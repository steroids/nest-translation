import {ArgumentsHost, Catch} from '@nestjs/common';
import {ValidationException} from '@steroidsjs/nest/usecases/exceptions/ValidationException';
import {ValidationExceptionFilter} from '@steroidsjs/nest/infrastructure/filters/ValidationExceptionFilter';
import {IErrorsCompositeObject} from '@steroidsjs/nest/usecases/interfaces/IErrorsCompositeObject';
import {TranslationHelper} from '../../domain/helpers/TranslationHelper';

@Catch(ValidationException)
export class TranslationValidationExceptionFilter extends ValidationExceptionFilter {
    catch(exception: ValidationException, host: ArgumentsHost) {
        exception.errors = this.translate(exception.errors);
        super.catch(exception, host);
    }

    private translate(data: IErrorsCompositeObject | string | string[]): any {
        if (typeof data === 'string') {
            return TranslationHelper.translate(data);
        }

        if (Array.isArray(data)) {
            return data.map((item) => this.translate(item));
        }

        if (typeof data === 'object' && data !== null) {
            Object.keys(data).forEach((key) => {
                data[key] = this.translate(data[key]);
            });
            return data;
        }

        return data;
    }
}
