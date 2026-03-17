export interface ITranslationOptions {
    lang?: string,
    args?: ({
        [k: string]: any,
    } | string)[] | {
        [k: string]: any,
    },
    defaultValue?: string,
    debug?: boolean,
}
