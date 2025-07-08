import {MigrationInterface, QueryRunner} from '@steroidsjs/typeorm';

export class NotifierSendLogTable1751873819729 implements MigrationInterface {
    name = 'NotifierSendLogTable1751873819729'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "notifier_send_log"
            ADD CONSTRAINT "FK_3db80a14ce984ccb1a184838dc7" FOREIGN KEY ("sendRequestId") REFERENCES "notifier_send_request"("id") ON DELETE NO ACTION ON UPDATE CASCADE
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "notifier_send_log" DROP CONSTRAINT "FK_3db80a14ce984ccb1a184838dc7"
        `);
    }
}
