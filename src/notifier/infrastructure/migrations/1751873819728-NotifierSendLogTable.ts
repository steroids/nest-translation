import {MigrationInterface, QueryRunner} from '@steroidsjs/typeorm';

export class NotifierSendLogTable1751873819728 implements MigrationInterface {
    name = 'NotifierSendLogTable1751873819728'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "notifier_send_log" (
                "id" SERIAL NOT NULL,
                "providerType" character varying NOT NULL,
                "providerName" character varying NOT NULL,
                "status" character varying NOT NULL,
                "errorMessage" character varying,
                "receiver" character varying NOT NULL,
                "sendRequestId" integer,
                "createTime" TIMESTAMP(0) NOT NULL,
                CONSTRAINT "PK_7bea2d05d8966010a87abb70025" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "notifier_send_log"
        `);
    }
}
