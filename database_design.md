# TaskFlow Database Architecture

## 1. Users Collection
- **_id**: ObjectId (Auto-generated)
- **name**: String
- **email**: String
- **password**: String (Will be encrypted)
- **role**: String ("Admin" or "User")

## 2. Projects Collection
- **_id**: ObjectId (Auto-generated)
- **name**: String
- **description**: String
- **status**: String ("Planned", "In Progress", "Completed")

## 3. Tasks Collection
- **_id**: ObjectId (Auto-generated)
- **title**: String
- **description**: String
- **status**: String ("To Do", "In Progress", "Done")
- **projectId**: ObjectId (References Projects Collection)
- **assignedTo**: ObjectId (References Users Collection)