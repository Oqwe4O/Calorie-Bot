-- CreateTable
CREATE TABLE "daily_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "total_calories" INTEGER DEFAULT 0,
    "total_protein" DECIMAL DEFAULT 0,
    "total_fats" DECIMAL DEFAULT 0,
    "total_carbs" DECIMAL DEFAULT 0,

    CONSTRAINT "daily_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "meals" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "daily_log_id" UUID NOT NULL,
    "name" VARCHAR NOT NULL,
    "calories" INTEGER NOT NULL,
    "protein" DECIMAL,
    "fats" DECIMAL,
    "carbs" DECIMAL,

    CONSTRAINT "meals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "telegram_id" VARCHAR NOT NULL,
    "gender" VARCHAR NOT NULL,
    "age" INTEGER NOT NULL,
    "weight" DECIMAL NOT NULL,
    "height" DECIMAL NOT NULL,
    "activity_level" VARCHAR NOT NULL,
    "calorie_goal" INTEGER,
    "protein_goal" INTEGER,
    "fats_goal" INTEGER,
    "carbs_goal" INTEGER,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "unique_user_date" ON "daily_logs"("user_id", "date");

-- CreateIndex
CREATE UNIQUE INDEX "users_telegram_id_key" ON "users"("telegram_id");

-- AddForeignKey
ALTER TABLE "daily_logs" ADD CONSTRAINT "fk_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "meals" ADD CONSTRAINT "fk_daily_log" FOREIGN KEY ("daily_log_id") REFERENCES "daily_logs"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
