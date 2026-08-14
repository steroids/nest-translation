import {AcceptLanguageResolver} from 'nestjs-i18n';
import {ITranslationModuleConfig} from '../interfaces/ITranslationModuleConfig';

const TRANSLATION_LANGUAGE_RU = 'ru';
const TRANSLATION_LANGUAGE_EN = 'en';
const TRANSLATION_FALLBACK_LANGUAGE = TRANSLATION_LANGUAGE_RU;
const TRANSLATION_LANGUAGES = [
    TRANSLATION_LANGUAGE_EN,
    TRANSLATION_LANGUAGE_RU,
];

export default (): ITranslationModuleConfig => ({
    path: process.env.TRANSLATION_PATH || 'translations',
    languages: TRANSLATION_LANGUAGES,
    fallbackLanguage: TRANSLATION_FALLBACK_LANGUAGE,
    resolvers: [AcceptLanguageResolver],
});
