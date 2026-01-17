// Episode data structure
const episodeData = {
    1: { title: "Cruelty", season: 1, number: 1 },
    2: { title: "Trainer Sakonji Urokodaki", season: 1, number: 2 },
    3: { title: "Sabito and Makomo", season: 1, number: 3 },
    4: { title: "Final Selection", season: 1, number: 4 },
    5: { title: "My Own Steel", season: 1, number: 5 }
};

let currentEpisode = 1;
let totalEpisodes = 5;

// Episode Selection
const episodeItems = document.querySelectorAll('.episode-item');
episodeItems.forEach(item => {
    item.addEventListener('click', function() {
        // Remove active class from all episodes
        episodeItems.forEach(ep => ep.classList.remove('active'));
        
        // Add active class to clicked episode
        this.classList.add('active');
        
        // Get episode data
        const episodeNum = parseInt(this.dataset.episode);
        const season = parseInt(this.dataset.season);
        
        // Update current episode
        currentEpisode = episodeNum;
        
        // Update title
        const episodeTitle = this.querySelector('h4').textContent;
        document.getElementById('currentEpisodeTitle').textContent = `Episode ${episodeNum} - ${episodeTitle}`;
        document.getElementById('currentSeason').textContent = `Season ${season}`;
        document.getElementById('currentEp').textContent = episodeNum;
        
        // Update video player (would load new video source)
        updateVideoPlayer(episodeNum, season);
    });
});

// Episode Navigation Buttons
document.getElementById('prevEpisode').addEventListener('click', () => {
    if (currentEpisode > 1) {
        currentEpisode--;
        loadEpisode(currentEpisode);
    }
});

document.getElementById('nextEpisode').addEventListener('click', () => {
    if (currentEpisode < totalEpisodes) {
        currentEpisode++;
        loadEpisode(currentEpisode);
    }
});

function loadEpisode(episodeNum) {
    // Find and click the episode item
    const targetEpisode = document.querySelector(`.episode-item[data-episode="${episodeNum}"]`);
    if (targetEpisode) {
        targetEpisode.click();
        // Scroll episode into view
        targetEpisode.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Update button states
    document.getElementById('prevEpisode').disabled = episodeNum === 1;
    document.getElementById('nextEpisode').disabled = episodeNum === totalEpisodes;
}

function updateVideoPlayer(episode, season) {
    const player = document.getElementById('mainPlayer');
    // In a real app, you would update the video source here
    // player.src = `videos/season${season}/episode${episode}.mp4`;
    player.currentTime = 0;
    player.play();
}

// Star Rating
const starInputs = document.querySelectorAll('.star-rating input');
const ratingMessage = document.querySelector('.rating-message');

starInputs.forEach(input => {
    input.addEventListener('change', function() {
        const rating = this.value;
        ratingMessage.textContent = `Thank you for rating this anime ${rating} stars!`;
        ratingMessage.style.display = 'block';
        
        setTimeout(() => {
            ratingMessage.style.display = 'none';
        }, 3000);
    });
});

// Comment Submission
const commentText = document.getElementById('commentText');
const submitComment = document.getElementById('submitComment');
const commentsList = document.getElementById('commentsList');

submitComment.addEventListener('click', addComment);
commentText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addComment();
    }
});

function addComment() {
    const text = commentText.value.trim();
    
    if (text === '') {
        return;
    }
    
    const comment = createCommentElement(text);
    commentsList.insertBefore(comment, commentsList.firstChild);
    
    commentText.value = '';
    
    // Add animation
    comment.style.opacity = '0';
    comment.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        comment.style.transition = 'all 0.3s ease';
        comment.style.opacity = '1';
        comment.style.transform = 'translateY(0)';
    }, 10);
}

function createCommentElement(text) {
    const comment = document.createElement('div');
    comment.className = 'comment';
    
    const avatars = ['👤', '🧑', '👩', '👨', '🙂'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    
    comment.innerHTML = `
        <div class="user-avatar">${randomAvatar}</div>
        <div class="comment-content">
            <h4>You <span class="comment-time">Just now</span></h4>
            <p>${escapeHtml(text)}</p>
            <div class="comment-actions">
                <button class="like-btn"><i class="fas fa-thumbs-up"></i> 0</button>
                <button class="reply-btn"><i class="fas fa-reply"></i> Reply</button>
            </div>
        </div>
    `;
    
    // Add like functionality to the new comment
    const likeBtn = comment.querySelector('.like-btn');
    let likes = 0;
    likeBtn.addEventListener('click', function() {
        likes++;
        this.innerHTML = `<i class="fas fa-thumbs-up"></i> ${likes}`;
        this.style.color = '#8a2be2';
    });
    
    return comment;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add like functionality to existing comments
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const currentLikes = parseInt(this.textContent.trim().split(' ')[1] || 0);
        const newLikes = currentLikes + 1;
        this.innerHTML = `<i class="fas fa-thumbs-up"></i> ${newLikes}`;
        this.style.color = '#8a2be2';
    });
});

// Season accordion functionality
const seasonInputs = document.querySelectorAll('input[name="season"]');
seasonInputs.forEach(input => {
    input.addEventListener('change', function() {
        // Update total episodes based on selected season
        const episodesInSeason = this.nextElementSibling.nextElementSibling.querySelectorAll('.episode-item').length;
        totalEpisodes = episodesInSeason;
        document.getElementById('totalEp').textContent = totalEpisodes;
    });
});

// Initialize button states
document.getElementById('prevEpisode').disabled = true;
document.getElementById('totalEp').textContent = totalEpisodes;

// Video player controls
const video = document.getElementById('mainPlayer');

video.addEventListener('ended', function() {
    // Auto-play next episode when current one ends
    if (currentEpisode < totalEpisodes) {
        setTimeout(() => {
            currentEpisode++;
            loadEpisode(currentEpisode);
        }, 2000);
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    
    switch(e.key) {
        case 'ArrowLeft':
            video.currentTime -= 10;
            break;
        case 'ArrowRight':
            video.currentTime += 10;
            break;
        case ' ':
            e.preventDefault();
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
            break;
        case 'n':
            if (currentEpisode < totalEpisodes) {
                document.getElementById('nextEpisode').click();
            }
            break;
        case 'p':
            if (currentEpisode > 1) {
                document.getElementById('prevEpisode').click();
            }
            break;
    }
});