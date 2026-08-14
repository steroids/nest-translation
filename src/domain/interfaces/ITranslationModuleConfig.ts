import {I18nOptionResolver} from 'nestjs-i18n';

export interface ITranslationModuleConfig {
    path: string,
    languages: string[],
    fallbackLanguage: string,
    resolvers: I18nOptionResolver[],
}
