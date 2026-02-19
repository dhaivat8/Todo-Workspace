# Multi-Tenant Node.js Application

This project is a multi-tenant Node.js application that implements a layered architecture with various features including role-based access control, hierarchical tasks, recurring tasks, optimistic locking, activity/audit logging, filtering, pagination, sorting, soft delete, scheduled permanent deletion, and JWT authentication.

## Project Structure

```
multi-tenant-nodejs-app
├── src
│   ├── app.js
│   ├── config
│   │   └── database.js
│   ├── controllers
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── middlewares
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   └── roleMiddleware.js
│   ├── models
│   │   ├── auditLog.js
│   │   ├── task.js
│   │   ├── tenant.js
│   │   └── user.js
│   ├── repositories
│   │   ├── taskRepository.js
│   │   ├── tenantRepository.js
│   │   └── userRepository.js
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   ├── services
│   │   ├── authService.js
│   │   ├── taskService.js
│   │   └── userService.js
│   ├── utils
│   │   ├── jwtUtils.js
│   │   ├── logger.js
│   │   └── pagination.js
│   └── validators
│       ├── taskValidator.js
│       └── userValidator.js
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Features

- **Multi-Tenant Workspaces**: Supports multiple workspaces with isolated data.
- **Role-Based Access Control**: Implements user roles and permissions for secure access.
- **Hierarchical Tasks**: Allows tasks to be organized in a hierarchy.
- **Recurring Tasks**: Supports the creation of tasks that recur at specified intervals.
- **Optimistic Locking**: Prevents conflicts during concurrent updates.
- **Activity/Audit Logging**: Logs user actions for accountability and tracking.
- **Filtering, Pagination, and Sorting**: Provides efficient data retrieval and management.
- **Soft Delete**: Allows for marking records as deleted without permanent removal.
- **Scheduled Permanent Deletion**: Automatically removes soft-deleted records after a specified period.
- **JWT Authentication**: Secures endpoints with JSON Web Tokens.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd multi-tenant-nodejs-app
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables, such as database connection strings and JWT secrets.

5. Start the server:
   ```
   node server.js
   ```

## Usage

- Use the defined routes to interact with the application.
- Refer to the documentation in each controller for specific endpoint details.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.