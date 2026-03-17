import {ITranslationOptions} from './ITranslationOptions';

export interface ITranslationService {
    translate(key: string, options?: ITranslationOptions): string,
}
