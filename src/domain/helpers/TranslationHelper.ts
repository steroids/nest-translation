import {ITranslationOptions} from '../interfaces/ITranslationOptions';
import {ITranslationService} from '../interfaces/ITranslationService';

export class TranslationHelper {
    private static _translationService: ITranslationService;

    static set translationService(translationService: ITranslationService) {
        TranslationHelper._translationService = translationService;
    }

    /**
     * Перевод строк
     * @param key ключ, по которому лежит перевод. Не стоит использовать шаблонные строки (`Example ${someValue}`)
     * @param options параметры перевода
     */
    static translate(key: string, options?: ITranslationOptions): string {
        if (!TranslationHelper._translationService) {
            throw new Error('Translation Service is not initialized');
        }
        return TranslationHelper._translationService.translate(key, options);
    }
}

export const __ = TranslationHelper.translate;
