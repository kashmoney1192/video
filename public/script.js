// Load videos on page load
document.addEventListener('DOMContentLoaded', () => {
    loadVideos();
});

// Handle video upload
document.getElementById('uploadForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const fileInput = document.getElementById('videoFile');
    const statusDiv = document.getElementById('uploadStatus');
    const file = fileInput.files[0];

    if (!file) {
        showStatus('Please select a video file', 'error');
        return;
    }

    const formData = new FormData();
    formData.append('video', file);

    try {
        statusDiv.textContent = 'Uploading...';
        statusDiv.className = '';
        statusDiv.style.display = 'block';

        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            showStatus('Video uploaded successfully!', 'success');
            fileInput.value = '';
            loadVideos();
        } else {
            showStatus(data.error || 'Upload failed', 'error');
        }
    } catch (error) {
        showStatus('Error uploading video: ' + error.message, 'error');
    }
});

// Load and display videos
async function loadVideos() {
    const videoList = document.getElementById('videoList');
    videoList.innerHTML = '<div class="loading">Loading videos...</div>';

    try {
        const response = await fetch('/videos');
        const videos = await response.json();

        if (videos.length === 0) {
            videoList.innerHTML = '<div class="no-videos">No videos uploaded yet. Be the first to upload!</div>';
            return;
        }

        videoList.innerHTML = '';
        videos.forEach(video => {
            const videoItem = createVideoItem(video);
            videoList.appendChild(videoItem);
        });
    } catch (error) {
        videoList.innerHTML = '<div class="no-videos">Error loading videos</div>';
    }
}

// Create video item element
function createVideoItem(video) {
    const div = document.createElement('div');
    div.className = 'video-item';

    const videoElement = document.createElement('video');
    videoElement.controls = true;
    videoElement.src = `/uploads/${video.filename}`;

    const info = document.createElement('div');
    info.className = 'video-info';

    const uploadDate = new Date(video.uploadDate);
    info.innerHTML = `
        <p><strong>Filename:</strong> ${video.filename}</p>
        <p><strong>Uploaded:</strong> ${uploadDate.toLocaleString()}</p>
    `;

    div.appendChild(videoElement);
    div.appendChild(info);

    return div;
}

// Show status message
function showStatus(message, type) {
    const statusDiv = document.getElementById('uploadStatus');
    statusDiv.textContent = message;
    statusDiv.className = type;
    statusDiv.style.display = 'block';

    if (type === 'success') {
        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 3000);
    }
}
