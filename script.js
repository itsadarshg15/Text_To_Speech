function speak(){
        var text = document.getElementById("text-input").value;
        console.log(text);
        responsiveVoice.speak(text, "US English Female");   
        }
// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
    const startButton = document.getElementById("startButton");
    const stopButton = document.getElementById("stopButton");
    const audioPlayer = document.getElementById("audioPlayer");

    let mediaRecorder;
    let audioChunks = [];

    // Main function to set up the recorder
    async function setupAudioRecording() {
        try {
            // 1. Get user permission and access the microphone stream
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            // 2. Create a new MediaRecorder instance with the stream
            mediaRecorder = new MediaRecorder(stream);

            // 3. Set up the event listener for when data is available
            mediaRecorder.ondataavailable = event => {
                audioChunks.push(event.data);
            };

            // 4. Set up the event listener for when the recording stops
            mediaRecorder.onstop = () => {
                // Combine all audio chunks into a single Blob
                const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });

                // Create a URL from the Blob
                const audioUrl = URL.createObjectURL(audioBlob);

                // Set the audio player's source to the new URL
                audioPlayer.src = audioUrl;
                
                // Reset the chunks array for the next recording
                audioChunks = [];
            };
            
            console.log("Audio recording is set up and ready.");

        } catch (error) {
            console.error("Error accessing the microphone:", error);
            alert("Error: Could not access the microphone. Please ensure you have given permission and are using a secure connection (HTTPS).");
        }
    }

    // 5. Wire up the button event listeners
    startButton.addEventListener("click", () => {
        if (mediaRecorder) {
            mediaRecorder.start();
            startButton.disabled = true;
            stopButton.disabled = false;
            console.log("Recording started.");
        }
    });

    stopButton.addEventListener("click", () => {
        if (mediaRecorder) {
            mediaRecorder.stop();
            startButton.disabled = false;
            stopButton.disabled = true;
            console.log("Recording stopped.");
        }
    });

    // Initialize the setup when the page loads
    setupAudioRecording();
});