CREATE TABLE `events` (
	`id` text PRIMARY KEY NOT NULL,
	`visitor` text NOT NULL,
	`day` text NOT NULL,
	`kind` text NOT NULL,
	`mode` text NOT NULL,
	`product` text,
	`source` text NOT NULL,
	`created` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `events_day_kind` ON `events` (`day`,`kind`);--> statement-breakpoint
CREATE INDEX `events_visitor_day` ON `events` (`visitor`,`day`);--> statement-breakpoint
CREATE TABLE `submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`visitor` text NOT NULL,
	`type` text NOT NULL,
	`target` text,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`series` text NOT NULL,
	`price` integer,
	`note` text NOT NULL,
	`photo` text,
	`status` text NOT NULL,
	`created` integer NOT NULL,
	`reviewed` integer
);
--> statement-breakpoint
CREATE INDEX `submissions_status` ON `submissions` (`status`,`created`);--> statement-breakpoint
CREATE INDEX `submissions_visitor` ON `submissions` (`visitor`,`created`);