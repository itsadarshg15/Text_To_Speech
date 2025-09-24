🎤 Voice Tools: Text-to-Speech & Audio Recorder
A simple yet powerful web application built with vanilla JavaScript that demonstrates two key browser-based voice functionalities: converting text into speech and recording audio from a microphone.

✨ Features
🗣️ Text-to-Speech: Enter any text and have the browser speak it out loud using a clear, synthesized voice.

🔴 Live Audio Recording: Record audio directly from your microphone.

▶️ Audio Playback: Listen to your recordings immediately after you stop.

💻 Simple UI: A clean and intuitive interface built with HTML and CSS, making it easy to use.

🛠️ Technologies Used
HTML5: For the basic structure and content.

CSS3: For styling the user interface.

Vanilla JavaScript: For all the application logic.

ResponsiveVoice.js API: An external library used for the Text-to-Speech functionality.

MediaRecorder API: A native browser API used for recording audio.

getUserMedia API: A native browser API for requesting and accessing the user's microphone.

🚀 How to Run
This project must be run from a local web server. Browsers block microphone access on file:// URLs for security reasons.

Clone or Download: Get the project files onto your local machine.

Use a Local Server (Easiest Way):

If you use Visual Studio Code, install the Live Server extension.

Right-click on index.html and choose "Open with Live Server".

Alternative Local Server (Python):

Open your terminal in the project's root directory.

Open your browser and go to http://localhost:8000.

Grant Permission: The browser will prompt you for microphone access when the page loads. You must click "Allow" for the recording functionality to work.

⚙️ Key Processes Explained
🗣️ Text-to-Speech Workflow
Input: The user types text into the designated <textarea>.

Library: The ResponsiveVoice.js library is included in index.html via a <script> tag. An API key is required for it to function.

Trigger: The user clicks the "Speak" button, which executes the speak() function in script.js.

Execution: The function grabs the text from the textarea and passes it to the responsiveVoice.speak() method. This method handles the complex process of speech synthesis and plays the audio through the user's speakers.

🔴 Audio Recording Workflow
Permission First: On page load, the script immediately calls navigator.mediaDevices.getUserMedia({ audio: true }). This prompts the user for microphone permission. This is an asynchronous operation.

Initialization: If permission is granted, a live audio stream is received. This stream is used to create a new MediaRecorder instance.

Recording:

When the user clicks "Start Recording", the mediaRecorder.start() method is called.

The mediaRecorder listens to the audio stream and fires a dataavailable event periodically, providing chunks of audio data. These chunks are collected and stored in an array.

Stopping & Finalizing:

When the user clicks "Stop Recording", the mediaRecorder.stop() method is called.

This triggers the onstop event. Inside this event's handler, all the collected audio chunks are combined into a single Blob (a file-like object).

Playback: A unique URL is generated from this Blob using URL.createObjectURL(). This URL is then set as the src for the <audio> player element, making the new recording immediately available for the user to listen to.







