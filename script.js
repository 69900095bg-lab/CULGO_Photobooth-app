document.addEventListener('DOMContentLoaded', () => {
    const videoFeed = document.getElementById('video-feed');
    const filterSelect = document.getElementById('filter-select');
    const captureBtn = document.getElementById('capture-btn');
    const snapshotSection = document.getElementById('snapshot-section');
    const photoCanvas = document.getElementById('photo-canvas');
    const downloadBtn = document.getElementById('download-btn');
    
    let stream = null;

    // Initialize Webcam
    async function initWebcam() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            videoFeed.srcObject = stream;
        } catch (err) {
            console.error("Error accessing webcam: ", err);
            alert("Could not access webcam. Please ensure permissions are granted.");
        }
    }

    // Apply Filter to Live Feed
    filterSelect.addEventListener('change', (e) => {
        videoFeed.style.filter = e.target.value !== 'none' ? e.target.value : 'none';
    });

    // Capture Snapshot
    captureBtn.addEventListener('click', () => {
        if (!stream) return;

        // Set canvas dimensions to match video stream
        photoCanvas.width = videoFeed.videoWidth;
        photoCanvas.height = videoFeed.videoHeight;
        
        const ctx = photoCanvas.getContext('2d');
        
        // Apply current filter to canvas context before drawing
        const currentFilter = filterSelect.value;
        if (currentFilter !== 'none') {
            ctx.filter = currentFilter;
        } else {
            ctx.filter = 'none';
        }

        // Draw the current video frame onto canvas
        ctx.drawImage(videoFeed, 0, 0, photoCanvas.width, photoCanvas.height);
        
        // Show snapshot section
        snapshotSection.style.display = 'block';
        
        // Scroll to snapshot smoothly
        snapshotSection.scrollIntoView({ behavior: 'smooth' });
    });

    // Download Photo
    downloadBtn.addEventListener('click', () => {
        const imageURL = photoCanvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imageURL;
        link.download = 'photobooth_snapshot.png';
        link.click();
    });

    // Start Webcam on load
    initWebcam();
});
