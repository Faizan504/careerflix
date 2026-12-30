CREATE TABLE `globals` (
	`k` text PRIMARY KEY NOT NULL,
	`v` text NOT NULL,
	`updated` integer
);
--> statement-breakpoint
CREATE TABLE `hits` (
	`ip` text NOT NULL,
	`act` text NOT NULL,
	`ts` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `hits_ip_act` ON `hits` (`ip`,`act`);--> statement-breakpoint
CREATE TABLE `items` (
	`kind` text NOT NULL,
	`id` text NOT NULL,
	`owner` text NOT NULL,
	`data` text NOT NULL,
	`created` integer,
	`updated` integer,
	PRIMARY KEY(`kind`, `id`)
);
--> statement-breakpoint
CREATE INDEX `items_owner` ON `items` (`owner`);--> statement-breakpoint
CREATE TABLE `kv` (
	`uid` text NOT NULL,
	`k` text NOT NULL,
	`v` text NOT NULL,
	`updated` integer,
	PRIMARY KEY(`uid`, `k`)
);
--> statement-breakpoint
CREATE TABLE `meta` (
	`k` text PRIMARY KEY NOT NULL,
	`v` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `msgs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`sender` text NOT NULL,
	`recip` text NOT NULL,
	`body` text NOT NULL,
	`ts` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `msgs_pair` ON `msgs` (`sender`,`recip`);--> statement-breakpoint
CREATE TABLE `sessions` (
	`token` text PRIMARY KEY NOT NULL,
	`uid` text NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `sessions_uid` ON `sessions` (`uid`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`pass` text NOT NULL,
	`name` text NOT NULL,
	`role` text DEFAULT 'member' NOT NULL,
	`status` text DEFAULT 'Active' NOT NULL,
	`verified` integer DEFAULT 0 NOT NULL,
	`disc` text,
	`country` text,
	`city` text,
	`stage` text,
	`created` integer,
	`last` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);