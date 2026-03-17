import {Module} from '@steroidsjs/nest/infrastructure/decorators/Module';
import {I18nModule} from 'nestjs-i18n';
import {ITranslationModuleConfig} from '../domain/interfaces/ITranslationModuleConfig';
import translationConfig from '../domain/configs/TranslationModuleConfig';
import {FlatJsonLoader} from './loaders/FlatJsonLoader';
import {TranslationExtractCommand} from './commands/TranslationExtractCommand';

export class TranslationModule {
    static forRoot(config?: Partial<ITranslationModuleConfig>) {
        return Module({
            global: true,
            config: (): ITranslationModuleConfig => ({
                ...translationConfig(),
                ...config,
            }),
            module: (moduleConfig: ITranslationModuleConfig) => ({
                imports: [
                    I18nModule.forRoot({
                        fallbackLanguage: moduleConfig.fallbackLanguage,
                        loaderOptions: {
                            path: moduleConfig.path,
                        },
                        loader: FlatJsonLoader,
                        resolvers: moduleConfig.resolvers,
                    }),
                ],
                providers: [TranslationExtractCommand],
            }),
        })(TranslationModule);
    }
}
