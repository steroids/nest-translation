import * as fs from 'fs';
import * as path from 'path';
import {I18nLoader} from 'nestjs-i18n';
import {ModuleHelper} from '@steroidsjs/nest/infrastructure/helpers/ModuleHelper';
import {TranslationModule} from '../TranslationModule';
import {ITranslationModuleConfig} from '../../domain/interfaces/ITranslationModuleConfig';

export class FlatJsonLoader extends I18nLoader {
    async languages(): Promise<string[]> {
        return ModuleHelper.getConfig<ITranslationModuleConfig>(TranslationModule).languages;
    }

    async load(): Promise<Record<string, any>> {
        const translationPath = ModuleHelper.getConfig<ITranslationModuleConfig>(TranslationModule).path;

        const allowedLanguages = await this.languages();

        const emptyTranslations: Record<string, Record<string, any>> = Object.fromEntries(
            allowedLanguages.map(lang => [lang, {}]),
        );

        if (!(fs.existsSync(translationPath))) {
            return emptyTranslations;
        }

        const filledTranslationsEntries = Object.entries(emptyTranslations)
            .map(([lang, translation]) => {
                const filePath = path.join(translationPath, `${lang}.json`);
                try {
                    const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
                    const filteredTranslations = Object
                        .entries(content)
                        .filter(
                            ([_, value]) => value !== null && value !== '',
                        );
                    return [lang, Object.fromEntries(filteredTranslations)];
                } catch (error) {
                    return [lang, translation];
                }
            });

        return Object.fromEntries(filledTranslationsEntries);
    }
}
