CREATE TABLE material_tasks (
 owner TEXT NOT NULL,
 project_id TEXT NOT NULL,
 batch TEXT NOT NULL UNIQUE,
 title TEXT NOT NULL,
 items TEXT NOT NULL,
 updated INTEGER NOT NULL,
 PRIMARY KEY(owner,project_id)
);
