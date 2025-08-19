# MERN Authentication Boilerplate

A secure, production-ready authentication API built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring JWT authentication, role-based authorization, and protected routes.

## Features

- JWT (JSON Web Token) authentication  
- Secure password hashing with bcryptjs  
- Role-based authorization (Admin/User)  
- Protected routes middleware  
- Cookie-based token storage  
- MongoDB database integration  
- Error handling middleware  
- Environment variables configuration  
- Ready-to-use Postman collection  

## Quick Start

### Prerequisites

- Node.js (v14 or higher)  
- MongoDB (local or Atlas cloud)  
- Postman (for API testing)  

### Installation

1. Clone the repository  
   git clone https://github.com/mariakassimm/Authentication-Boilerplate.git   
  

2. Install dependencies  
   cd backend  
   npm install  

3. Set up environment variables  
   # Create a .env file in the backend directory  
   touch .env  

   Add the following variables in `.env`:  

   NODE_ENV=development  
   PORT=5000  
   MONGODB_URI=mongodb://localhost:27017/mern_auth  
   JWT_SECRET=your_secret_jwt 
   JWT_EXPIRE=30d  

4. Start the development server  
   npm run dev  

The API will be running on:  
http://localhost:5000
