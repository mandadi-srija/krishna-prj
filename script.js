// document.getElementById("start-chat").addEventListener("click", function() {
//     document.getElementById("chatbot").style.display = "flex";
//     document.getElementById("start-chat").style.display = "none";
// });

// document.getElementById("send-btn").addEventListener("click", function() {
//     const userInput = document.getElementById("user-input").value.trim();
//     if (userInput !== "") {
//         addUserMessage(userInput);
//         generateKrishnaReply(userInput);
//         document.getElementById("user-input").value = "";
//     }
// });

// function addUserMessage(message) {
//     const chatBody = document.getElementById("chatbot-body");
//     const userMessageDiv = document.createElement("div");
//     userMessageDiv.classList.add("user-message");
//     userMessageDiv.textContent = message;
//     chatBody.appendChild(userMessageDiv);
//     chatBody.scrollTop = chatBody.scrollHeight;
// }

// function generateKrishnaReply(userInput) {
//     const chatBody = document.getElementById("chatbot-body");
//     const krishnaReplyDiv = document.createElement("div");
//     krishnaReplyDiv.classList.add("krishna-message");

//     // Krishna's response based on the user's message
//     if (userInput.toLowerCase().includes("happy")) {
//         krishnaReplyDiv.textContent = "Oh! Wonderful! You can listen to peaceful slogans by selecting the happy emoji provided.";
//         document.getElementById("emoji-selection").style.display = "block";
//     } else if (userInput.toLowerCase().includes("sad")) {
//         krishnaReplyDiv.textContent = "Don't worry, dear one. Everything will be fine. How are you feeling? 😊";
//         document.getElementById("emoji-selection").style.display = "block";
//     } else if (userInput.toLowerCase().includes("hopeless")) {
//         krishnaReplyDiv.textContent = "Don't worry; you will become hopeful. Just believe in yourself!";
//         document.getElementById("emoji-selection").style.display = "block";
//     } else {
//         krishnaReplyDiv.textContent = "Ok, set your mood accordingly by choosing the relevant emoji.";
//         document.getElementById("emoji-selection").style.display = "block";
//     }

//     chatBody.appendChild(krishnaReplyDiv);
//     chatBody.scrollTop = chatBody.scrollHeight;
// }

// function emojiSelect(emoji) {
//     const chatBody = document.getElementById("chatbot-body");
//     const userEmojiDiv = document.createElement("div");
//     userEmojiDiv.classList.add("user-message");
//     userEmojiDiv.textContent = emoji;

//     const krishnaReplyDiv = document.createElement("div");
//     krishnaReplyDiv.classList.add("krishna-message");
//     const audioPlayer = document.getElementById("audioPlayer");

//     if (emoji === "😊") {
//         krishnaReplyDiv.textContent = "I see you're feeling happy! Always stay joyful, and remember me in your happiness!";
//         audioPlayer.src = 'happy.mp3'; // Path to your happy audio file
//     } else if (emoji === "😔") {
//         krishnaReplyDiv.textContent = "It seems you're feeling low. Remember, I am always with you, guiding and protecting you.";
//         audioPlayer.src = 'sad.mp3'; // Path to your sad audio file
//     } else if (emoji === "😎") {
//         krishnaReplyDiv.textContent = "Ah! You're feeling cool and confident! Always stay balanced and composed, dear one!";
//         audioPlayer.src = 'cool.mp3'; // Path to your cool audio file
//     }

//     chatBody.appendChild(userEmojiDiv);
//     chatBody.appendChild(krishnaReplyDiv);
//     chatBody.scrollTop = chatBody.scrollHeight;

//     // Play the audio
//     audioPlayer.play();

//     // Hide emoji selection after the user picks one
//     document.getElementById("emoji-selection").style.display = "none";
// }
document.getElementById("start-chat").addEventListener("click", function() {
    document.getElementById("chatbot").style.display = "flex";
    document.getElementById("start-chat").style.display = "none";
});

document.getElementById("send-btn").addEventListener("click", function() {
    const userInput = document.getElementById("user-input").value.trim();
    if (userInput !== "") {
        addUserMessage(userInput);
        generateKrishnaReply(userInput);
        document.getElementById("user-input").value = "";
    }
});

function addUserMessage(message) {
    const chatBody = document.getElementById("chatbot-body");
    const userMessageDiv = document.createElement("div");
    userMessageDiv.classList.add("user-message");
    userMessageDiv.textContent = message;
    chatBody.appendChild(userMessageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function generateKrishnaReply(userInput) {
    const chatBody = document.getElementById("chatbot-body");
    const krishnaReplyDiv = document.createElement("div");
    krishnaReplyDiv.classList.add("krishna-message");

    if (userInput.toLowerCase().includes("happy")) {
        krishnaReplyDiv.textContent = "Oh! Wonderful! You can listen to peaceful slogans by selecting the happy emoji provided.";
        document.getElementById("emoji-selection").style.display = "block";
    } else if (userInput.toLowerCase().includes("sad")) {
        krishnaReplyDiv.textContent = "Don't worry, dear one. Everything will be fine. How are you feeling? 😊";
        document.getElementById("emoji-selection").style.display = "block";
    } else if (userInput.toLowerCase().includes("hopeless")) {
        krishnaReplyDiv.textContent = "Don't worry; you will become hopeful. Just believe in yourself!";
        document.getElementById("emoji-selection").style.display = "block";
    } else {
        krishnaReplyDiv.textContent = "Ok, set your mood accordingly by choosing the relevant emoji.";
        document.getElementById("emoji-selection").style.display = "block";
    }

    chatBody.appendChild(krishnaReplyDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function emojiSelect(emoji) {
    const chatBody = document.getElementById("chatbot-body");
    const userEmojiDiv = document.createElement("div");
    userEmojiDiv.classList.add("user-message");
    userEmojiDiv.textContent = emoji;

    const krishnaReplyDiv = document.createElement("div");
    krishnaReplyDiv.classList.add("krishna-message");
    const audioPlayer = document.getElementById("audioPlayer");
    const videoPlayer = document.getElementById("videoPlayer");
    const videoSource = document.getElementById("videoSource");

    if (emoji === "😊") {
        krishnaReplyDiv.textContent = "I see you're feeling happy! Always stay joyful, and remember me in your happiness!";
        audioPlayer.src = 'happy.mp3'; // Path to your happy audio file
        videoSource.src = 'happy.mp4'; // Path to your happy video file
    } else if (emoji === "😔") {
        krishnaReplyDiv.textContent = "It seems you're feeling low. Remember, I am always with you, guiding and protecting you.";
        audioPlayer.src = 'sad.mp3'; // Path to your sad audio file
        videoSource.src = 'sad.mp4'; // Path to your sad video file
    } else if (emoji === "😎") {
        krishnaReplyDiv.textContent = "Ah! You're feeling cool and confident! Always stay balanced and composed, dear one!";
        audioPlayer.src = 'cool.mp3'; // Path to your cool audio file
        videoSource.src = 'cool.mp4'; // Path to your cool video file
    }

    chatBody.appendChild(userEmojiDiv);
    chatBody.appendChild(krishnaReplyDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    // Play the audio
    audioPlayer.play();
    videoPlayer.style.display = "block"; // Show the video player
    videoPlayer.load(); // Load the new video
    videoPlayer.play(); // Play the video

    // Hide emoji selection after the user picks one
    document.getElementById("emoji-selection").style.display = "none";
}
