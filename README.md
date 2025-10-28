# CipherStudio

A secure file management and collaboration platform with real-time features. CipherStudio provides a robust system for file uploads, user authentication, and secure file handling using AWS S3.

## Features

- **Secure File Management**: Upload, download, update, and delete files
- **User Authentication**: Secure signup/login system with JWT
- **AWS S3 Integration**: Cloud storage for files and folders
- **Theme Support**: Light/Dark mode options
- **Responsive Design**: Works on all devices
- **Profile Management**: User profiles with customizable settings

## Tech Stack

### Frontend

- React.js
- CSS3

### Backend

- Node.js
- Express.js
- MongoDB
- AWS S3
- JWT Authentication

### Key Dependencies

- bcryptjs (password hashing)
- multer (file handling)
- @aws-sdk/client-s3 (AWS integration)
- mongoose (MongoDB ODM)

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- MongoDB
- AWS Account with S3 bucket
- npm 

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/cipherStudio.git
cd cipherStudio
```

2. **Install dependencies**

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd frontend
npm install
```

3. **Environment Variables**
   Create a `.env` file in the backend directory:

```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=your_aws_region
AWS_BUCKET_NAME=your_bucket_name
```

4. **Start the application**

```bash
# Start backend
cd backend
npm run dev

# Start frontend (in a new terminal)
cd frontend
npm start
```

## API Endpoints

### Authentication

- POST `/api/auth/signup` - Register new user
- POST `/api/auth/login` - User login
- POST `/api/auth/logout` - User logout

### Files

- POST `/api/files` - Upload file/folder
- GET `/api/files/:id` - Get file
- PUT `/api/files/:id` - Update file
- DELETE `/api/files/:id` - Delete file

## Project Structure

```
cipherStudio/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   └── public/
└── README.md
```

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Secure file uploads
- Protected routes
- AWS S3 secure storage

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
