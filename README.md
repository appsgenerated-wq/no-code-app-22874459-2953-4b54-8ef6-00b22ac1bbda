# FlavorFusion - Recipe Sharing App

Welcome to FlavorFusion, a complete web application for sharing and discovering recipes, built entirely with Manifest and React.

## Features

- **User Authentication**: Secure user accounts for chefs to manage their content.
- **Recipe Management**: Full CRUD (Create, Read, Update, Delete) functionality for recipes.
- **Image Uploads**: Add beautiful images to your recipes.
- **Community Reviews**: Users can rate and review recipes.
- **Role-Based Access Control**: Admins have full control, while chefs can only manage their own recipes.
- **Auto-generated Admin Panel**: A complete admin interface at `/admin` for managing all data.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- A running Manifest backend instance (or use the provided demo backend).

### Frontend Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

### Accessing the App

- **Landing Page**: `http://localhost:5173`
- **Demo User Login**: Use the 'Try Demo Login' button. Credentials: `chef@manifest.build` / `password`
- **Admin Panel**: `http://localhost:5173/admin`. Credentials: `admin@manifest.build` / `admin`
