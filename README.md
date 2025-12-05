# Video Upload Website

A simple web application that allows users to upload videos and view them in a list.

## Features

- Upload videos in various formats (mp4, avi, mov, wmv, flv, mkv, webm)
- Display all uploaded videos in a grid layout
- Play videos directly in the browser
- Shows upload date for each video

## Deploy to Vercel (from GitHub)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kashmoney1192/video)

**Quick Deploy Steps:**

1. Go to [Vercel](https://vercel.com)
2. Sign in with your GitHub account
3. Click "Add New Project"
4. Import this repository: `kashmoney1192/video`
5. Click "Deploy"
6. Your site will be live at a URL like: `https://video-xxx.vercel.app`

Vercel will automatically deploy from your `main` branch whenever you push changes.

## Local Installation

1. Clone the repository:
```bash
git clone https://github.com/kashmoney1192/video.git
cd video
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

1. Click on the file input to select a video file
2. Click "Upload" to upload the video
3. Your video will appear in the list below
4. Click play on any video to watch it

## Technologies Used

- Node.js
- Express.js
- Multer (for file uploads)
- HTML/CSS/JavaScript

## License

MIT
