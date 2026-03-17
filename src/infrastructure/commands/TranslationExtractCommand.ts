import {Command} from 'nestjs-command';
import {Injectable} from '@nestjs/common';
import {TranslationExtractHelper} from '../helpers/TranslationExtractHelper';

@Injectable()
export class TranslationExtractCommand {
    @Command({
        command: 'extract-translations',
        describe: 'Extract keys for translation from code',
    })
    async extractTranslations() {
        await TranslationExtractHelper.extractTranslations();
    }
}
