// Toggle topic form
const showTopicBtn = document.getElementById('showTopicForm');
const topicForm = document.getElementById('topicForm');
const cancelTopicBtn = document.getElementById('cancelTopic');
const submitTopicBtn = document.getElementById('submitTopic');

showTopicBtn.addEventListener('click', () => {
    topicForm.style.display = 'block';
    topicForm.scrollIntoView({ behavior: 'smooth' });
});

cancelTopicBtn.addEventListener('click', () => {
    topicForm.style.display = 'none';
    document.getElementById('topicTitle').value = '';
    document.getElementById('topicDescription').value = '';
});

// Submit new topic
submitTopicBtn.addEventListener('click', () => {
    const title = document.getElementById('topicTitle').value.trim();
    const description = document.getElementById('topicDescription').value.trim();
    
    if (title === '' || description === '') {
        alert('Please fill in both title and description');
        return;
    }
    
    createNewTopic(title, description);
    
    // Reset form
    document.getElementById('topicTitle').value = '';
    document.getElementById('topicDescription').value = '';
    topicForm.style.display = 'none';
});

function createNewTopic(title, description) {
    const topicsList = document.querySelector('.topics-list');
    const topicCard = document.createElement('div');
    topicCard.className = 'topic-card';
    
    topicCard.innerHTML = `
        <div class="topic-header">
            <h3>${escapeHtml(title)}</h3>
            <span class="topic-badge new">✨ New</span>
        </div>
        <p class="topic-description">${escapeHtml(description)}</p>
        <div class="topic-meta">
            <span class="topic-author">👤 You</span>
            <span class="topic-stats">💬 0 replies • 👁️ 0 views</span>
            <span class="topic-time">Just now</span>
        </div>
        <button class="view-discussion-btn" data-topic="new-${Date.now()}">View Discussion</button>
    `;
    
    topicsList.insertBefore(topicCard, topicsList.firstChild);
    
    // Add animation
    topicCard.style.opacity = '0';
    topicCard.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        topicCard.style.transition = 'all 0.3s ease';
        topicCard.style.opacity = '1';
        topicCard.style.transform = 'translateY(0)';
    }, 10);
    
    // Add click event to view discussion
    const viewBtn = topicCard.querySelector('.view-discussion-btn');
    viewBtn.addEventListener('click', () => showDiscussion(title));
}

// View discussion functionality
const viewDiscussionBtns = document.querySelectorAll('.view-discussion-btn');
const discussionView = document.getElementById('discussionView');
const topicsSection = document.querySelector('.topics-section');
const backBtn = document.getElementById('backToTopics');

viewDiscussionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const topicTitle = this.closest('.topic-card').querySelector('h3').textContent;
        showDiscussion(topicTitle);
    });
});

function showDiscussion(title) {
    topicsSection.style.display = 'none';
    discussionView.style.display = 'block';
    document.getElementById('discussionTitle').textContent = title;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

backBtn.addEventListener('click', () => {
    discussionView.style.display = 'none';
    topicsSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Submit reply
const submitReplyBtn = document.getElementById('submitReply');
const replyText = document.getElementById('replyText');
const postsContainer = document.getElementById('postsContainer');

submitReplyBtn.addEventListener('click', addReply);
replyText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        addReply();
    }
});

function addReply() {
    const text = replyText.value.trim();
    
    if (text === '') {
        return;
    }
    
    const post = createPost(text);
    postsContainer.appendChild(post);
    
    replyText.value = '';
    
    // Add animation
    post.style.opacity = '0';
    post.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        post.style.transition = 'all 0.3s ease';
        post.style.opacity = '1';
        post.style.transform = 'translateY(0)';
    }, 10);
    
    // Scroll to new post
    post.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function createPost(text) {
    const post = document.createElement('div');
    post.className = 'post reply';
    
    const avatars = ['👤', '🧑', '👩', '👨', '🙂'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    
    post.innerHTML = `
        <div class="post-author">
            <div class="author-avatar">${randomAvatar}</div>
            <div class="author-info">
                <h4>You</h4>
                <span>Member</span>
            </div>
        </div>
        <div class="post-content">
            <p>${escapeHtml(text)}</p>
            <div class="post-actions">
                <button class="like-btn"><span class="icon">👍</span> Like (0)</button>
                <button class="reply-btn"><span class="icon">💬</span> Reply</button>
                <span class="post-time">Just now</span>
            </div>
        </div>
    `;
    
    // Add like functionality
    const likeBtn = post.querySelector('.like-btn');
    let likes = 0;
    likeBtn.addEventListener('click', function() {
        likes++;
        this.innerHTML = `<span class="icon">👍</span> Like (${likes})`;
        this.style.background = 'rgba(138, 43, 226, 0.4)';
    });
    
    return post;
}

// Add like functionality to existing posts
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const currentText = this.textContent;
        const match = currentText.match(/\((\d+)\)/);
        const currentLikes = match ? parseInt(match[1]) : 0;
        const newLikes = currentLikes + 1;
        
        const icon = this.querySelector('.icon');
        this.innerHTML = `${icon ? icon.outerHTML : '<span class="icon">👍</span>'} Like (${newLikes})`;
        this.style.background = 'rgba(138, 43, 226, 0.4)';
    });
});

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Simulate online users updating
setInterval(() => {
    const onlineCount = document.querySelector('.online-count');
    const randomNumber = Math.floor(Math.random() * 20) + 120;
    onlineCount.textContent = `+${randomNumber} more online`;
}, 10000);