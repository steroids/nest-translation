import {
    ArgumentsHost,
    Catch, ExceptionFilter,
    HttpException,
} from '@nestjs/common';
import {Response} from 'express';
import {TranslationHelper} from '../../domain/helpers/TranslationHelper';

@Catch(HttpException)
export class TranslationHttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        const status = exception.getStatus();
        const responseFromException = exception.getResponse();

        let translatedMessage: any = '';

        if (typeof responseFromException === 'string') {
            translatedMessage = TranslationHelper.translate(responseFromException);
        } else if (
            typeof responseFromException === 'object'
            && responseFromException !== null
            && 'message' in responseFromException
        ) {
            const responseMessage = (responseFromException as any).message;

            if (Array.isArray(responseMessage)) {
                translatedMessage = responseMessage.map((message) => TranslationHelper.translate(message));
            } else {
                translatedMessage = TranslationHelper.translate(responseMessage);
            }
        }

        const responseBody = {
            statusCode: status,
            message: translatedMessage,
            error: exception.name.replace('Exception', ''),
        };

        response.status(status).json(responseBody);
    }
}
