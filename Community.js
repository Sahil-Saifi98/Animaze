const inputBox = document.querySelector('#comm2');
const form = document.querySelector('[role="form"]');
const commentList = document.querySelector('.comments');
const createComment = (comment) =>{
    const newComment = document.createElement('div');
    newComment.innerHTML = `
    <div class="comment one">${comment}</div>
    `
    commentList.append(newComment);
}

const addComment = (e) => {
    e.preventDefault();
    if (inputBox.value.trim() !== "") {
        createComment(inputBox.value)
        inputBox.value = ""
    }
}
form.addEventListener('submit',addComment);
