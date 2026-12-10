dragElement(document.getElementById("sets"));
dragElement(document.getElementById("map"));
dragElement(document.getElementById("notes"));
dragElement(document.getElementById("gallery"));
dragElement(document.getElementById("camera"));
dragElement(document.getElementById("music"));
dragElement(document.getElementById("photobooth"));
dragElement(document.getElementById("support"));
dragElement(document.getElementById("videoGallery"));
dragElement(document.getElementById("filePreview"));
dragElement(document.getElementById("videoPreview"));

closeWindow(document.getElementById("map"));
closeWindow(document.getElementById("notes"));
closeWindow(document.getElementById("gallery"));
closeWindow(document.getElementById("camera"));
closeWindow(document.getElementById("music"));
closeWindow(document.getElementById("photobooth"));
closeWindow(document.getElementById("support"));
closeWindow(document.getElementById("videoGallery"));
closeWindow(document.getElementById("filePreview"));
closeWindow(document.getElementById("videoPreview"));
closeWindow(document.getElementById("filePreview"));

//date and time
function updateTime() {
    const timeText = document.querySelector("#time");
    const dateText = document.querySelector("#date");
    if (!timeText) return;

    timeText.textContent = new Date().toLocaleDateString();
    dateText.textContent = new Date().toLocaleTimeString();
}
updateTime();
setInterval(updateTime, 1000);

//func to close windows
function closeWindow(element) {
    const close = element.querySelector(".closeButton");
    close.addEventListener("click", function () {
        element.style.display = "none";
        element.querySelector("video")?.pause();
        syncCamState();
    })
}

//func to open windows
var biggestIndex = 10;
function openWindow() {
    const appOpenButtons = document.querySelectorAll(".appButton");

    appOpenButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const targetId = button.getAttribute("data-target");
            const targetWindow = document.getElementById(targetId);

            if (targetWindow) {
                targetWindow.style.display = "flex";
                biggestIndex += 10;
                targetWindow.style.zIndex = biggestIndex;
                if (targetId === "music") {
                    restartMarquee(albumLabelText);
                    restartMarquee(trackTitleText);
                }
                syncCamState();
            }
        });
    });
}
openWindow();

//func to enable drag
function dragElement(element) {
    var initialX = 0;
    var initialY = 0;
    var currentX = 0;
    var currentY = 0;

    const header = element.querySelector(".header");
    if (header) {
        header.onmousedown = startDragging;
    }

    else {
        element.onmousedown = startDragging;
    }

    function startDragging(e) {
        e.preventDefault();

        initialX = e.clientX;
        initialY = e.clientY;

        document.onmouseup = stopDragging;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e.preventDefault();

        currentX = initialX - e.clientX;
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;

        element.style.top = (element.offsetTop - currentY) + "px";
        element.style.left = (element.offsetLeft - currentX) + "px";

    }

    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

//func for sidebar in notes app
const notesWindow = document.getElementById("notes");
const links = notesWindow.querySelectorAll(".sidebar a");
const tabs = notesWindow.querySelectorAll(".tab");

links.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        links.forEach((l) => l.classList.remove("active"));
        tabs.forEach((t) => t.classList.remove("active"));

        link.classList.add("active");
        document.getElementById(link.dataset.tab).classList.add("active");
    });
});

//func for sidebar in "support" app
const supportWindow = document.getElementById("support");
const links2 = supportWindow.querySelectorAll("a[data-tab]");
const tabs2 = supportWindow.querySelectorAll(".tab");

links2.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const targetTab = supportWindow.querySelector(`#${CSS.escape(link.dataset.tab)}`);
        if (!targetTab) return;

        links2.forEach((l) => l.classList.remove("active"));
        tabs2.forEach((t) => t.classList.remove("active"));

        link.classList.add("active");
        targetTab.classList.add("active");
    });
});

//func for rendering gallery
const galleryData = {
    camera: [],
    nj: [
        { name: "p1", src: "assets/conceptPics/nj/nj1.jpg" },
        { name: "p2", src: "assets/conceptPics/nj/nj2.jpg" },
        { name: "p3", src: "assets/conceptPics/nj/nj3.jpg" },
        { name: "p4", src: "assets/conceptPics/nj/nj4.jpg" },
        { name: "p5", src: "assets/conceptPics/nj/nj5.jpg" },
        { name: "p6", src: "assets/conceptPics/nj/nj6.jpg" },
        { name: "p7", src: "assets/conceptPics/nj/nj7.jpg" }
    ],
    jin: [
        { name: "p1", src: "assets/conceptPics/jin/jin1.jpg" },
        { name: "p2", src: "assets/conceptPics/jin/jin2.jpg" },
        { name: "p3", src: "assets/conceptPics/jin/jin3.jpg" },
        { name: "p4", src: "assets/conceptPics/jin/jin4.jpg" },
        { name: "p5", src: "assets/conceptPics/jin/jin5.jpg" },
        { name: "p6", src: "assets/conceptPics/jin/jin6.jpg" },
        { name: "p7", src: "assets/conceptPics/jin/jin7.jpg" }
    ],
    yg: [
        { name: "p1", src: "assets/conceptPics/yg/yg1.jpg" },
        { name: "p2", src: "assets/conceptPics/yg/yg2.jpg" },
        { name: "p3", src: "assets/conceptPics/yg/yg3.jpg" },
        { name: "p4", src: "assets/conceptPics/yg/yg4.jpg" },
        { name: "p5", src: "assets/conceptPics/yg/yg5.jpg" },
        { name: "p6", src: "assets/conceptPics/yg/yg6.jpg" },
        { name: "p7", src: "assets/conceptPics/yg/yg7.jpg" }
    ],
    jh: [
        { name: "p1", src: "assets/conceptPics/jh/jh1.jpg" },
        { name: "p2", src: "assets/conceptPics/jh/jh2.jpg" },
        { name: "p3", src: "assets/conceptPics/jh/jh3.jpg" },
        { name: "p4", src: "assets/conceptPics/jh/jh4.jpg" },
        { name: "p5", src: "assets/conceptPics/jh/jh5.jpg" },
        { name: "p6", src: "assets/conceptPics/jh/jh6.jpg" },
        { name: "p7", src: "assets/conceptPics/jh/jh7.jpg" }
    ],
    th: [
        { name: "p1", src: "assets/conceptPics/th/th1.jpg" },
        { name: "p2", src: "assets/conceptPics/th/th2.jpg" },
        { name: "p3", src: "assets/conceptPics/th/th3.jpg" },
        { name: "p4", src: "assets/conceptPics/th/th4.jpg" },
        { name: "p5", src: "assets/conceptPics/th/th5.jpg" },
        { name: "p6", src: "assets/conceptPics/th/th6.jpg" },
        { name: "p7", src: "assets/conceptPics/th/th7.jpg" }
    ],
    jm: [
        { name: "p1", src: "assets/conceptPics/jm/jm1.jpg" },
        { name: "p2", src: "assets/conceptPics/jm/jm2.jpg" },
        { name: "p3", src: "assets/conceptPics/jm/jm3.jpg" },
        { name: "p4", src: "assets/conceptPics/jm/jm4.jpg" },
        { name: "p5", src: "assets/conceptPics/jm/jm5.jpg" },
        { name: "p6", src: "assets/conceptPics/jm/jm6.jpg" },
        { name: "p7", src: "assets/conceptPics/jm/jm7.jpg" }
    ],
    jk: [
        { name: "p1", src: "assets/conceptPics/jk/jk1.jpg" },
        { name: "p2", src: "assets/conceptPics/jk/jk2.jpg" },
        { name: "p3", src: "assets/conceptPics/jk/jk3.jpg" },
        { name: "p4", src: "assets/conceptPics/jk/jk4.jpg" },
        { name: "p5", src: "assets/conceptPics/jk/jk5.jpg" },
        { name: "p6", src: "assets/conceptPics/jk/jk6.jpg" },
        { name: "p7", src: "assets/conceptPics/jk/jk7.jpg" }
    ],
    us: [
        { name: "p1", src: "assets/conceptPics/us/us1.jpg" },
        { name: "p2", src: "assets/conceptPics/us/us2.jpg" },
        { name: "p3", src: "assets/conceptPics/us/us3.jpg" },
        { name: "p4", src: "assets/conceptPics/us/us4.jpg" },
        { name: "p5", src: "assets/conceptPics/us/us5.jpg" },
        { name: "p6", src: "assets/conceptPics/us/us6.jpg" },
        { name: "p7", src: "assets/conceptPics/us/us7.jpg" },
        { name: "p8", src: "assets/conceptPics/us/us8.jpg" },
        { name: "p9", src: "assets/conceptPics/us/us9.jpg" },
        { name: "p10", src: "assets/conceptPics/us/us10.jpg" },
        { name: "p11", src: "assets/conceptPics/us/us11.jpg" },
        { name: "p12", src: "assets/conceptPics/us/us12.jpg" },
        { name: "p13", src: "assets/conceptPics/us/us13.jpg" },
    ]
};

const galleryContent = document.getElementById('galleryContent');
const galleryPath = document.getElementById('galleryPath');
const galleryBack = document.getElementById("backButton");


let currentFolder = null;

function renderGallery() {
    galleryContent.innerHTML = '';

    if (galleryBack) {
        galleryBack.hidden = !currentFolder;
    }
    if (!currentFolder) {
        galleryPath.textContent = 'C://Gallery';

        Object.keys(galleryData).forEach((folderName) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'folderLabled';
            wrapper.innerHTML = `
                <button>
                    <img src="assets/icons/folder.png" alt="${folderName}">
                    <span>${folderName}</span>
                </button>
            `;

            wrapper.querySelector('button').addEventListener('click', () => {
                currentFolder = folderName;
                renderGallery();
            });

            galleryContent.appendChild(wrapper);
        });
        return;
    }

    galleryPath.textContent = `C://Gallery/${currentFolder}`;

    const files = galleryData[currentFolder];

    if (files.length === 0) {
        galleryContent.innerHTML = '<p>empty</p>';
        return;
    }

    files.forEach((file) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'folderLabled';
        wrapper.innerHTML = `
            <button>
                <img src = "${file.src}">
                <span>${file.name}</span>
            </button>
        `;

        wrapper.querySelector('button').addEventListener('click', () => {
            openImagePreview(file);
        });

        galleryContent.appendChild(wrapper);
    });
}

//back button for gallery
if (galleryBack) {
    galleryBack.addEventListener('click', () => {
        currentFolder = null;
        renderGallery();
    });
}

//open files
const filePreview = document.getElementById('filePreview');
const previewImg = document.getElementById('previewImg');
function openImagePreview(file) {
    previewImg.src = file.src;
    previewImg.alt = file.name || 'File preview';
    filePreview.hidden = false;
    filePreview.style.display = "flex";
}

renderGallery();

//camera app logic
var video = document.getElementById('video');
var camera = document.getElementById('camera');
var shutter = document.getElementById('shutter');

let activeStream = null;
let isShutterBound = false;
let cameraRequest = null;

function isCamOpen() {
    if (!camera) return false;
    return window.getComputedStyle(camera).display !== 'none';
}

function bindShutterOnce() {
    const sound = new Audio('assets/shutter.mp3');
    if (!shutter || isShutterBound) return;
    shutter.addEventListener('click', () => {

        video.classList.add('bright-video');
        setInterval(() => {
            video.classList.remove('bright-video');
        }, 500);
        sound.play('assets/shutter.mp3');
        capturePhoto();
    });
    isShutterBound = true;
}

function startCam() {
    if (!video) return

    video.style.transform = 'scaleX(-1)';
    bindShutterOnce();

    if (activeStream) {
        video.srcObject = activeStream;
        video.play().catch(() => { });
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('Camera unavailable. Use localhost or HTTPS and allow camera access.');
        video.setAttribute('title', 'Camera unavailable. Use localhost or HTTPS and allow camera access.');
        return;
    }

    if (cameraRequest) return;

    cameraRequest = navigator.mediaDevices.getUserMedia({ video: true })
        .then(function (stream) {
            if (!isCamOpen()) {
                stream.getTracks().forEach(function (track) {
                    track.stop();
                });
                return;
            }

            activeStream = stream;
            video.srcObject = stream;
            return video.play();
        })
        .catch(function (err) {
            console.error('Camera error:', err);
            video.setAttribute('title', err.name === 'NotAllowedError'
                ? 'Camera permission was denied.'
                : 'Could not start the camera.');
        })
        .finally(function () {
            cameraRequest = null;
        });
}

function stopCam() {
    if (activeStream) {
        activeStream.getTracks().forEach(function (track) {
            track.stop();
        });
        activeStream = null;
    }

    if (video) {
        video.srcObject = null;
    }
}

function capturePhoto() {
    if (!video) return;

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;

    const snapshotCanvas = document.createElement('canvas');
    snapshotCanvas.width = width;
    snapshotCanvas.height = height;

    const snapContext = snapshotCanvas.getContext('2d');
    if (!snapContext) return;

    snapContext.translate(snapshotCanvas.width, 0);
    snapContext.scale(-1, 1);
    snapContext.drawImage(video, 0, 0, width, height);

    const dataUrl = snapshotCanvas.toDataURL('image/png');

    if (typeof galleryData === 'object' && galleryData !== null) {
        if (!Array.isArray(galleryData.camera)) {
            galleryData.camera = [];
        }

        galleryData.camera.push({
            name: `img.png`,
            src: dataUrl
        });

        if (currentFolder === 'camera') {
            renderGallery();
        }
    }
}

function syncCamState() {
    if (isCamOpen()) {
        startCam();
    }
    else {
        stopCam();
    }
}

renderGallery();
syncCamState();

//music app

const albums = [
    {
        title: "The Most Beautiful Moment in Life Pt.1",
        cover: "assets/music/cd_1.png",
        tracks: [
            { title: "Intro: The Most Beautiful Moment in Life", src: "assets/music/hyyh_1/1_intro.mp3" },
            { title: "I Need U", src: "assets/music/hyyh_1/2_ineedu.mp3" },
            { title: "Hold Me Tight", src: "assets/music/hyyh_1/3_holdmetight.mp3" },
            { title: "Skit: Expectation!", src: "assets/music/hyyh_1/4_expectation.mp3" },
            { title: "Dope", src: "assets/music/hyyh_1/5_dope.mp3" },
            { title: "Boyz with Fun", src: "assets/music/hyyh_1/6_boyzwithfun.mp3" },
            { title: "Converse High", src: "assets/music/hyyh_1/7_conversehigh.mp3" },
            { title: "Moving On", src: "assets/music/hyyh_1/8_movingon.mp3" },
            { title: "Outro: Love Is Not Over", src: "assets/music/hyyh_1/9_outro.mp3" }
        ]
    },
    {
        title: "The Most Beautiful Moment in Life Pt.2",
        cover: "assets/music/cd_2.png",
        tracks: [
            { title: "Intro: Never Mind", src: "assets/music/hyyh_2/1_intro.mp3" },
            { title: "Run", src: "assets/music/hyyh_2/2_run.mp3" },
            { title: "Butterfly", src: "assets/music/hyyh_2/3_butterfly.mp3" },
            { title: "Whalien 52", src: "assets/music/hyyh_2/4_whalien52.mp3" },
            { title: "Ma City", src: "assets/music/hyyh_2/5_macity.mp3" },
            { title: "Baepsae", src: "assets/music/hyyh_2/6_baepsae.mp3" },
            { title: "Skit: One Night in a Strange City", src: "assets/music/hyyh_2/7_skit.mp3" },
            { title: "Autumn Leaves", src: "assets/music/hyyh_2/8_autumnleaves.mp3" },
            { title: "Outro: House of Cards", src: "assets/music/hyyh_2/9_outro.mp3" }
        ]
    }
];

let albumIndex = 0;
let trackIndex = 0;

const albumSelect = document.getElementById("albumSelect");
const albumLabelText = document.getElementById("albumLabelText");
const trackTitleText = document.querySelector("#trackTitle .marquee__inner");
const playPause = document.getElementById("playPause");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const audioPlayer = document.getElementById("audioPlayer");
const cdImage = document.querySelector(".cd img");

function restartMarquee(el) {
    if (!el) return;

    const container = el.parentElement;

    el.classList.remove("is-overflowing");
    el.style.animation = "none";
    void el.offsetHeight;

    const isOverflowing = el.scrollWidth > container.clientWidth;

    el.style.animation = "";

    if (isOverflowing) {
        void el.offsetHeight;
        el.classList.add("is-overflowing");
    }
}

function updateAlbumLabel() {
    const currentAlbum = albums[albumIndex];
    if (!albumLabelText) return;
    albumLabelText.textContent = albums[albumIndex].title;
    restartMarquee(albumLabelText);

    if (cdImage && currentAlbum.cover) {
        cdImage.src = currentAlbum.cover;
        cdImage.alt = `${currentAlbum.title} disc cover`;
    }
}

function populateAlbums() {
    albumSelect.innerHTML = "";
    albums.forEach((album, idx) => {
        const option = document.createElement("option");
        option.value = idx;
        option.textContent = album.title;
        albumSelect.appendChild(option);
    });
    albumSelect.value = String(albumIndex);
    updateAlbumLabel();
}

function loadTrack(autoPlay = false) {
    const currentAlbum = albums[albumIndex];
    const currentTrack = currentAlbum.tracks[trackIndex];

    audioPlayer.src = currentTrack.src;
    if (trackTitleText) {
        trackTitleText.textContent = currentTrack.title;
        restartMarquee(trackTitleText);
    }
    if (typeof renderTrackList === "function") {
        renderTrackList(currentAlbum.tracks);
    }

    if (autoPlay) {
        audioPlayer.play().catch(() => { });
    }
    updatePlayButton();
}

function togglePlayPause() {
    if (audioPlayer.paused) {
        audioPlayer.play().catch(() => { });
    }
    else {
        audioPlayer.pause();
    }
}

function updatePlayButton() {
    const isPaused = audioPlayer.paused;
    playPause.innerHTML = audioPlayer.paused ? `<img src='assets/icons/play.png'>` : `<img src='assets/icons/pause.png'>`;
    if (cdImage) {
        cdImage.classList.toggle("paused", isPaused);
    }
}

function nextTrack() {
    const tracks = albums[albumIndex].tracks;
    trackIndex = (trackIndex + 1) % tracks.length;
    loadTrack(!audioPlayer.paused);
}

function prevTrack() {
    const tracks = albums[albumIndex].tracks;
    trackIndex = (trackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(!audioPlayer.paused);
}

albumSelect.addEventListener("change", (e) => {
    albumIndex = Number(e.target.value);
    trackIndex = 0;
    updateAlbumLabel();
    loadTrack(!audioPlayer.paused);
});

playPause.addEventListener("click", togglePlayPause);
next.addEventListener("click", nextTrack);
prev.addEventListener("click", prevTrack);
audioPlayer.addEventListener("play", updatePlayButton);
audioPlayer.addEventListener("pause", updatePlayButton);
audioPlayer.addEventListener("ended", nextTrack);

populateAlbums();
loadTrack(false);

//func for rendering video gallery
const videoData = {
    DCIM: [
        { name: 1, src: "assets/vids/1.mp4" },
        { name: 2, src: "assets/vids/2.mp4" },
        { name: 3, src: "assets/vids/3.mp4" },
        { name: 4, src: "assets/vids/4.mp4" },
        { name: 5, src: "assets/vids/5.mp4" }
    ]
}

const videoContent = document.getElementById('videoContent');
let currentVidFolder = null;

function renderVidGallery() {
    videoContent.innerHTML = '';

    if (!currentVidFolder) {
        Object.keys(videoData).forEach((folderName) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'folderLabled';
            wrapper.innerHTML = `
        <button>
            <img src = "assets/icons/folder.png" alt="${folderName}">
            <span>${folderName}</span>
        </button>`;

            wrapper.querySelector('button').addEventListener('click', () => {
                currentVidFolder = folderName;
                renderVidGallery();
            });

            videoContent.appendChild(wrapper);
        });
        return;
    }

    const backBtn2 = document.createElement('button');
    backBtn2.type = 'button';
    backBtn2.className = 'backButton';
    backBtn2.id = 'backButtonVid';
    backBtn2.innerHTML = `<img src="assets/icons/arrow.png">`;
    backBtn2.addEventListener('click', () => {
        currentVidFolder = null;
        renderVidGallery();
    });
    videoContent.appendChild(backBtn2);

    const files = videoData[currentVidFolder] ?? [];

    files.forEach((file) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'folderLabled';
        wrapper.innerHTML = `
        <button class = "video-btn">
            <video src = "${file.src}#t=1" preload="metadata"></video>
            <span>${file.name}</span>
        </button> `;

        wrapper.querySelector('button').addEventListener('click', () => {
            openVideoPreview(file);
        });

        videoContent.appendChild(wrapper);
    });
}

function openVideoPreview(file) {
    const videoPreview = document.getElementById('videoPreview');
    const previewVideo = document.getElementById('previewVideo');
    previewVideo.src = file.src;
    previewVideo.load();
    videoPreview.hidden = false;
    videoPreview.style.display = "flex";
}

renderVidGallery();