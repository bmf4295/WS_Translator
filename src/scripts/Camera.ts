async function StartCamera() {
    const video = document.querySelector("#camera-feed") as HTMLVideoElement | null;

    const constraints = {
        video: {
            facingMode: "environment",
            frameRate:{max:30}
        },
        audio: false // Set to true if you want the microphone too
    };
    await navigator.mediaDevices.getUserMedia(constraints).then(stream => {
        if (video) {
            video.srcObject = stream;
            video.play();
        }
    }).catch(error => {
        console.error("Error accessing the camera: ", error);
        alert("Could not access camera. Please ensure you are using HTTPS.");
    })
}

export default StartCamera;