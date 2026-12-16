# Database Schema

Database: MongoDB (Atlas), database name `taskflow`, accessed with Mongoose.

## users

| Field | Type | Notes |
|---|---|---|
| _id | ObjectId | auto |
| name | String | required, trimmed |
| email | String | required, unique, lowercase |
| password | String | bcrypt hash, min length 8, hidden from queries by default |
| createdAt, updatedAt | Date | automatic timestamps |

## tasks

| Field | Type | Notes |
|---|---|---|
| _id | ObjectId | auto |
| user | ObjectId (ref User) | required, indexed, owner of the task |
| title | String | required, max 120 |
| description | String | max 1000, default empty |
| priority | String | `low`, `medium`, `high` (default `medium`) |
| status | String | `todo`, `in-progress`, `done` (default `todo`) |
| category | String | default `General` |
| deadline | Date | optional |
| subtasks | Array | each item: `title` (String, required), `done` (Boolean, default false) |
| createdAt, updatedAt | Date | automatic timestamps |

## Relationship

One user has many tasks (one-to-many). Each task stores the owner's id in `user`. Every task query filters by the logged-in user's id, so data is private per user.