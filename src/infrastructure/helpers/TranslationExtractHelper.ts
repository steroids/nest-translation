import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';
import * as fg from 'fast-glob';
import {isEqual as _isEqual} from 'lodash';
import {ModuleHelper} from "@steroidsjs/nest/infrastructure/helpers/ModuleHelper";
import {TranslationModule} from "../TranslationModule";
import {ITranslationModuleConfig} from "../../domain/interfaces/ITranslationModuleConfig";

export class TranslationExtractHelper {
    /**
     * Загружает существующие переводы из файла конкретного языка
     */
    private static loadTranslations(lang: string, translationPath: string): Record<string, string> {
        const filePath = path.join(translationPath, `${lang}.json`);
        if (!fs.existsSync(filePath)) {
            return {};
        }
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }

    /**
     * Сохраняет переводы в файл конкретного языка
     */
    private static saveTranslations(lang: string, translationPath: string, translations: Record<string, string>) {
        const filePath = path.join(translationPath, `${lang}.json`);
        fs.mkdirSync(translationPath, {recursive: true});
        fs.writeFileSync(filePath, JSON.stringify(translations, null, 2));
    }

    /**
     * Обходит AST-дерево TypeScript-файла и извлекает строки из:
     * - Вызовов функций перевода (указаны в translationFunctions, например, `__('Текст')`)
     * - Конструкторов исключений (например, `new BadRequestException('Текст')`)
     */
    private static parseFile(filePath: string) {
        const code = fs.readFileSync(filePath, 'utf-8');
        const sourceFile = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true);

        const stack: ts.Node[] = [sourceFile];
        const extractedKeys = new Set<string>();

        while (stack.length) {
            const currentNode = stack.pop();

            // Поиск вызова функции перевода
            if (ts.isCallExpression(currentNode)) {
                const expression = currentNode.expression;

                const isTranslationHelperCall = ts.isPropertyAccessExpression(expression) &&
                    ts.isIdentifier(expression.expression) &&
                    expression.expression.text === 'TranslationHelper' &&
                    expression.name.text === 'translate';

                const isTranslationAliasCall = ts.isIdentifier(expression) && expression.text === '__';

                if (isTranslationHelperCall || isTranslationAliasCall) {
                    const firstArg = currentNode.arguments?.[0];
                    if (firstArg && ts.isStringLiteral(firstArg)) {
                        extractedKeys.add(firstArg.text);
                    }
                }
            }

            // Поиск текста внутри исключений
            if (ts.isNewExpression(currentNode)) {
                const expression = currentNode.expression;

                if (ts.isIdentifier(expression) && expression.text.endsWith('Exception')) {
                    const firstArg = currentNode.arguments?.[0];

                    // new BadRequestException('text')
                    if (firstArg && ts.isStringLiteral(firstArg)) {
                        extractedKeys.add(firstArg.text);
                    }

                    // new BadRequestException({message: 'text'})
                    if (firstArg && ts.isObjectLiteralExpression(firstArg)) {
                        for (const property of firstArg.properties) {
                            if (
                                ts.isPropertyAssignment(property) &&
                                ts.isStringLiteral(property.initializer)
                            ) {
                                extractedKeys.add(property.initializer.text);
                            }
                        }
                    }
                }
            }

            stack.push(...currentNode.getChildren());
        }

        return extractedKeys;
    }

    /**
     * Сканирует исходный код, извлекает ключи переводов и синхронизирует их с существующими переводами
     */
    static async extractTranslations() {
        const config = ModuleHelper.getConfig<ITranslationModuleConfig>(TranslationModule);
        const filePaths = await fg('src/**/*.ts');
        const extractedKeys = new Set(filePaths.flatMap((filePath: string) => [...this.parseFile(filePath)]));

        config.languages.forEach((lang) => {
            let translations = this.loadTranslations(lang, config.path);
            let hasUpdates = false;

            if (!_isEqual(new Set(Object.keys(translations)), extractedKeys)) {
                hasUpdates = true;
                translations = Object.fromEntries(
                    Object.entries(translations).filter(([key]) => extractedKeys.has(key)),
                );
            }

            extractedKeys.forEach((key) => {
                if (!translations[key]) {
                    translations[key] = lang === config.fallbackLanguage ? key : '';
                    hasUpdates = true;
                }
            });

            if (hasUpdates) {
                this.saveTranslations(lang, config.path, translations);
            }
        });
    }
}
