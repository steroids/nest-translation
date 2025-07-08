import {MigrationInterface, QueryRunner} from '@steroidsjs/typeorm';

export class NotifierSendRequestTable1751873819728 implements MigrationInterface {
    name = 'NotifierSendRequestTable1751873819728'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "notifier_send_request" (
                "id" SERIAL NOT NULL,
                CONSTRAINT "PK_75759017a1c5ef4f4a75f9afd24" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "notifier_send_request"
        `);
    }
}
