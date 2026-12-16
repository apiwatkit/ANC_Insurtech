import { Migration } from '@mikro-orm/migrations';

export class Migration20261216143521_init_database extends Migration {

  override name = 'Migration20261216143521_init_database';

  override up(): void | Promise<void> {
    this.addSql(`create table \`categories\` (\`id\` int unsigned not null auto_increment primary key, \`code\` varchar(50) not null, \`name\` varchar(255) not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`categories\` add unique \`categories_code_unique\` (\`code\`);`);

    this.addSql(`create table \`coverages\` (\`id\` int unsigned not null auto_increment primary key, \`name\` varchar(255) not null, \`description\` text null, \`created_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`insureds\` (\`id\` int unsigned not null auto_increment primary key, \`national_id\` varchar(13) not null, \`first_name\` varchar(100) not null, \`last_name\` varchar(100) not null, \`date_of_birth\` datetime not null, \`created_at\` datetime not null, \`updated_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`insureds\` add unique \`insureds_national_id_unique\` (\`national_id\`);`);

    this.addSql(`create table \`insurers\` (\`id\` int unsigned not null auto_increment primary key, \`name\` varchar(255) not null, \`created_at\` datetime not null, \`updated_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`insurance_plans\` (\`id\` int unsigned not null auto_increment primary key, \`insurer_id\` int unsigned not null, \`category_id\` int unsigned not null, \`plan_code\` varchar(100) not null, \`name\` varchar(255) not null, \`description\` text null, \`is_active\` tinyint(1) not null default true, \`created_at\` datetime not null, \`updated_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`insurance_plans\` add index \`insurance_plans_insurer_id_index\` (\`insurer_id\`);`);
    this.addSql(`alter table \`insurance_plans\` add index \`insurance_plans_category_id_index\` (\`category_id\`);`);
    this.addSql(`alter table \`insurance_plans\` add unique \`insurance_plans_plan_code_unique\` (\`plan_code\`);`);

    this.addSql(`create table \`orders\` (\`id\` int unsigned not null auto_increment primary key, \`order_no\` varchar(50) not null, \`buyer_first_name\` varchar(100) not null, \`buyer_last_name\` varchar(100) not null, \`email\` varchar(255) not null, \`phone\` varchar(30) not null, \`shipping_address\` text not null, \`status\` enum('placed_order','paid','policy_issued','cancelled') not null default 'placed_order', \`ordered_at\` datetime not null, \`paid_at\` datetime null, \`cancelled_at\` datetime null, \`created_at\` datetime not null, \`updated_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`orders\` add unique \`orders_order_no_unique\` (\`order_no\`);`);

    this.addSql(`create table \`order_items\` (\`id\` int unsigned not null auto_increment primary key, \`order_id\` int unsigned not null, \`plan_id\` int unsigned not null, \`plan_name_snapshot\` varchar(255) not null, \`insurer_name_snapshot\` varchar(255) not null, \`premium_snapshot\` numeric(15,2) not null, \`created_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`order_items\` add index \`order_items_order_id_index\` (\`order_id\`);`);
    this.addSql(`alter table \`order_items\` add index \`order_items_plan_id_index\` (\`plan_id\`);`);

    this.addSql(`create table \`insured_persons\` (\`id\` int unsigned not null auto_increment primary key, \`order_item_id\` int unsigned not null, \`insured_id\` int unsigned not null, \`age_at_purchase\` int not null, \`premium_snapshot\` numeric(15,2) not null, \`created_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`insured_persons\` add index \`insured_persons_order_item_id_index\` (\`order_item_id\`);`);
    this.addSql(`alter table \`insured_persons\` add index \`insured_persons_insured_id_index\` (\`insured_id\`);`);
    this.addSql(`alter table \`insured_persons\` add unique \`insured_persons_order_item_id_insured_id_unique\` (\`order_item_id\`, \`insured_id\`);`);

    this.addSql(`create table \`order_status_history\` (\`id\` int unsigned not null auto_increment primary key, \`order_id\` int unsigned not null, \`old_status\` enum('placed_order','paid','policy_issued','cancelled') null, \`new_status\` enum('placed_order','paid','policy_issued','cancelled') not null, \`changed_at\` datetime not null, \`remark\` text null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`order_status_history\` add index \`order_status_history_order_id_index\` (\`order_id\`);`);

    this.addSql(`create table \`plan_coverages\` (\`id\` int unsigned not null auto_increment primary key, \`plan_id\` int unsigned not null, \`coverage_id\` int unsigned not null, \`sum_insured\` numeric(15,2) not null, \`created_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`plan_coverages\` add index \`plan_coverages_plan_id_index\` (\`plan_id\`);`);
    this.addSql(`alter table \`plan_coverages\` add index \`plan_coverages_coverage_id_index\` (\`coverage_id\`);`);
    this.addSql(`alter table \`plan_coverages\` add unique \`plan_coverages_plan_id_coverage_id_unique\` (\`plan_id\`, \`coverage_id\`);`);

    this.addSql(`create table \`plan_premiums\` (\`id\` int unsigned not null auto_increment primary key, \`plan_id\` int unsigned not null, \`min_age\` int not null, \`max_age\` int not null, \`premium\` numeric(15,2) not null, \`effective_from\` datetime null, \`effective_to\` date null, \`created_at\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`plan_premiums\` add index \`plan_premiums_plan_id_index\` (\`plan_id\`);`);
    this.addSql(`alter table \`plan_premiums\` add index \`plan_premiums_plan_id_min_age_max_age_index\` (\`plan_id\`, \`min_age\`, \`max_age\`);`);

    this.addSql(`alter table \`insurance_plans\` add constraint \`insurance_plans_insurer_id_foreign\` foreign key (\`insurer_id\`) references \`insurers\` (\`id\`);`);
    this.addSql(`alter table \`insurance_plans\` add constraint \`insurance_plans_category_id_foreign\` foreign key (\`category_id\`) references \`categories\` (\`id\`);`);

    this.addSql(`alter table \`order_items\` add constraint \`order_items_order_id_foreign\` foreign key (\`order_id\`) references \`orders\` (\`id\`);`);
    this.addSql(`alter table \`order_items\` add constraint \`order_items_plan_id_foreign\` foreign key (\`plan_id\`) references \`insurance_plans\` (\`id\`);`);

    this.addSql(`alter table \`insured_persons\` add constraint \`insured_persons_order_item_id_foreign\` foreign key (\`order_item_id\`) references \`order_items\` (\`id\`);`);
    this.addSql(`alter table \`insured_persons\` add constraint \`insured_persons_insured_id_foreign\` foreign key (\`insured_id\`) references \`insureds\` (\`id\`);`);

    this.addSql(`alter table \`order_status_history\` add constraint \`order_status_history_order_id_foreign\` foreign key (\`order_id\`) references \`orders\` (\`id\`);`);

    this.addSql(`alter table \`plan_coverages\` add constraint \`plan_coverages_plan_id_foreign\` foreign key (\`plan_id\`) references \`insurance_plans\` (\`id\`);`);
    this.addSql(`alter table \`plan_coverages\` add constraint \`plan_coverages_coverage_id_foreign\` foreign key (\`coverage_id\`) references \`coverages\` (\`id\`);`);

    this.addSql(`alter table \`plan_premiums\` add constraint \`plan_premiums_plan_id_foreign\` foreign key (\`plan_id\`) references \`insurance_plans\` (\`id\`);`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table \`insurance_plans\` drop foreign key \`insurance_plans_category_id_foreign\`;`);
    this.addSql(`alter table \`plan_coverages\` drop foreign key \`plan_coverages_coverage_id_foreign\`;`);
    this.addSql(`alter table \`insured_persons\` drop foreign key \`insured_persons_insured_id_foreign\`;`);
    this.addSql(`alter table \`insurance_plans\` drop foreign key \`insurance_plans_insurer_id_foreign\`;`);
    this.addSql(`alter table \`order_items\` drop foreign key \`order_items_plan_id_foreign\`;`);
    this.addSql(`alter table \`plan_coverages\` drop foreign key \`plan_coverages_plan_id_foreign\`;`);
    this.addSql(`alter table \`plan_premiums\` drop foreign key \`plan_premiums_plan_id_foreign\`;`);
    this.addSql(`alter table \`order_items\` drop foreign key \`order_items_order_id_foreign\`;`);
    this.addSql(`alter table \`order_status_history\` drop foreign key \`order_status_history_order_id_foreign\`;`);
    this.addSql(`alter table \`insured_persons\` drop foreign key \`insured_persons_order_item_id_foreign\`;`);

    this.addSql(`drop table if exists \`categories\`;`);
    this.addSql(`drop table if exists \`coverages\`;`);
    this.addSql(`drop table if exists \`insureds\`;`);
    this.addSql(`drop table if exists \`insurers\`;`);
    this.addSql(`drop table if exists \`insurance_plans\`;`);
    this.addSql(`drop table if exists \`orders\`;`);
    this.addSql(`drop table if exists \`order_items\`;`);
    this.addSql(`drop table if exists \`insured_persons\`;`);
    this.addSql(`drop table if exists \`order_status_history\`;`);
    this.addSql(`drop table if exists \`plan_coverages\`;`);
    this.addSql(`drop table if exists \`plan_premiums\`;`);
  }

}
