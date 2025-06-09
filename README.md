# Welcome to TechEvents Platform

Welcome to the Tech Events Platform! This is a web application that helps manage and discover tech related events in Algeria. The project is split into two main parts: the frontend (what users see and interact with) and the backend (where all the data is processed and stored).

## 🌟 Getting Started

### Cloning the Repository

1. Open your terminal
2. Navigate to where you want to store the project
3. Copy and paste this command:
   ```bash
   git clone https://github.com/itsslouiee/TechEvents-Code.git
   ```
4. Enter the project folder:
   ```bash
   cd TechEvents-Code
   ```

If you're using GitHub Desktop:
1. Click on `File` > `Clone Repository`
2. Paste the repository URL: `https://github.com/itsslouiee/TechEvents-Code.git`
3. Choose where to save it on your computer
4. Click "Clone"

## 📁 Project Structure Explained

Our project is organized into two main folders:

### 1. `frontend` Folder (The User Interface)
This is where all the code for what users see in their web browser.

Important locations in the frontend:
- `src/components`: Contains reusable pieces of the interface (like buttons, forms, etc.)
- `src/Routes`: Different pages users can visit (like login, event listings, etc.)
- `src/AdminPanel`: Special section for administrators to manage events
- `src/assets`: Images, icons, and other media files
- `src/styles`: How everything looks (colors, layouts, etc.)

### 2. `backend` Folder (The Logic)
This is where all the behind-the-scenes work happens, which makes the site function.

Important locations in the backend:
- `controllers`: Handles different functions of the platform (like log in, approve/reject organizers)
- `models`: Defines how we store information in the database
- `routes`: Determines what happens when users visit different URLs
- `middlewares`: Security and helper functions
- `config`: Important settings for the application

## 🚀 How to Run the Project

### For Developers

#### Backend Setup:
1. Open a terminal
2. Go to the backend folder: `cd backend`
3. Install required software: `npm install`
4. Create a file named `.env` with the necessary settings
5. Start the server: `npm run dev`
   
### .env File

Before running the project, you need to set up your environment variables. To create the `.env` file in the `backend` folder use the following template:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/tech-events
# Replace with your MongoDB Atlas connection string
DB_NAME=tech-events

# JWT and Cookie Configuration
JWT_SECRET_KEY=your_jwt_secret_key_here
COOKIE_SECRET=your_cookie_secret_here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Cloudinary Configuration (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email Configuration (for notifications)
COMPANY_EMAIL=your_gmail_address
COMPANY_PASSWORD=your_gmail_app_password
```

Important Notes:
1. Never commit the `.env` file to version control
2. For MongoDB configuration:
   - Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a new cluster (the free tier is sufficient)
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string and replace `<username>`, `<password>`, and `<cluster>` with your actual values
3. For `COMPANY_EMAIL` and `COMPANY_PASSWORD`, you need to:
   - Use a Gmail account
   - Generate an "App Password" from your Google Account settings
4. For Cloudinary configuration:
   - Sign up at cloudinary.com
   - Get your credentials from your dashboard
5. Replace all `your_*` values with your actual credentials

#### Frontend Setup:
1. Open a new terminal
2. Go to the frontend folder: `cd frontend`
3. Install required software: `npm install`
4. Start the website: `npm run dev`

### Running TechEvents

To view the project:
1. The website will be available at: http://localhost:5173
2. The admin panel can be accessed at: http://localhost:5173/admin
3. The API (backend) runs at: http://localhost:5000

## 💻 System Requirements

- Node.js version 16 or higher
- MongoDB database
- Modern web browser (Chrome, Firefox, Safari, or Edge)
- Operating System: Windows, macOS, or Linux

## 🔍 Important Notes for Cross-Platform Development

Since this project is developed on different operating systems (Windows and Linux), there are a few things to keep in mind:

1. File names are case-sensitive on Linux but not on Windows
   - Example: 'AdminLogin.css' and 'adminlogin.css' are the same on Windows but different on Linux
2. File paths use different slashes
   - Windows uses backslashes (\\)
   - Linux/Mac uses forward slashes (/)
   - Our code uses forward slashes (/) for consistency

## 🤝 Team Collaboration

When multiple team members work on the project:
1. Always pull the latest changes before starting work
2. Test changes on your local machine before sharing
3. Make sure file names match exactly (including capitalization)
4. Report any issues in the project's issue tracker


##  Common Issues and Solutions

1. **"Module not found" errors**
   - Solution: Run `npm install` in both frontend and backend folders

2. **Database connection issues**
   - Make sure MongoDB is running
   - Check if the database URL is correct in `.env` file

3. **File path issues**
   - Ensure you're using the correct case for file names
   - Use forward slashes (/) in import statements

##  📧 Support

If you encounter any issues:
1. Check the common issues section above
2. Look for error messages in the terminal
3. Contact our team at [techeventsofficial@gmail.com]

---
Created with ❤️ by [TechEvents Team]
