CREATE TABLE box_materials (
 owner TEXT NOT NULL,
 project_id TEXT NOT NULL,
 box_id TEXT NOT NULL,
 payload TEXT NOT NULL,
 revision TEXT NOT NULL,
 PRIMARY KEY(owner,project_id,box_id)
);
