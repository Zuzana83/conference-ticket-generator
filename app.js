const ticketFormSectionEl = document.querySelector(".ticket-generator");
const ticketSectionEl = document.querySelector(".generated-ticket");
const ticketFormEl = document.getElementById("ticketGeneratorForm");
const avatarInputEl = document.getElementById("fileUpload");
const avatarPreviewEl = document.querySelector(".preview-avatar-img-wrapper");
const avatarImage = document.getElementById("previewImg");
const uploadBtnEl = document.getElementById("uploadBtn");
const formRowImageEl = document.querySelector(".form-row-image");
const removeBtnEl = document.getElementById("removeAvatarImg");
const changeAvatarImgEl = document.getElementById("changeAvatarImg");
const infoWrapperEl = document.querySelector(".image-restriction-wrapper");
const fileUploadErrMsgEl = document.getElementById("fileUploadErr");
const fullNameInputEl = document.getElementById("fullName");
const emailInputEl = document.getElementById("userEmail");
const githubNameInputEl = document.getElementById("githubName");
const srErrorAnnouncementEl = document.getElementById("sr-err-announcement");
const srStatusAnnouncementEl = document.getElementById("sr-status-announcement");
const emptyStateWrapperEl = document.querySelector(".empty-state-wrapper");
// TICKETS DOM ELEMENTS
const sectionTitleEl = document.querySelector(".generated-ticket .section-title");
const usernameSpanEl = document.getElementById("userName");
const userEmailEl = document.getElementById("userEmailAddress");
const ticketAvatarImgEl = document.getElementById("ticketAvatar");
const usernameOnTicketEl = document.getElementById("usernameTicket");
const githubUsernameEl = document.getElementById("ticketGithubName");
const ticketNumEl = document.getElementById("ticketNumber");

const MAX_BYTES = 500 * 1024;
const errMsgEls = {
    fullName: document.getElementById("fullNameErr"),
    userEmail: document.getElementById("userEmailErr"),
    githubName: document.getElementById("githubNameErr"),
};

const textInputEls = [fullNameInputEl, emailInputEl, githubNameInputEl];

const MSG = {
    fullNameEmpty: "Full name cannot be empty.",
    emailEmpty: "Email cannot be empty.",
    emailInvalid: "Please enter a valid email address.",
    githubEmpty: "GitHub username cannot be empty.",
    avatarEmpty: "Avatar image cannot be empty.", 
    avatarSize: "File too large. Please upload a photo under 500KB.", 
    avatarType: "Image not supported. Must be jpg, png or jpeg.",
}

let avatarDataUrl = "";

function showError(el, errorMessage) {
    el.classList.add("error");
    const errMsgEl = errMsgEls[el.id];
    errMsgEl.textContent = errorMessage;
    const errWrapper = errMsgEl.parentElement;
    errWrapper.classList.add("show");
}

function clearError(input) {
    input.classList.remove("error");
    const errMsgEl = errMsgEls[input.id];
    errMsgEl.textContent = "";
    errMsgEl.parentElement.classList.remove("show");
}

function clearAvatarError() {
    fileUploadErrMsgEl.textContent = "";
    fileUploadErrMsgEl.parentElement.classList.remove("show");
}

textInputEls.forEach(input => {
    input.addEventListener("focus", () => clearError(input));
});

const active = () => formRowImageEl.classList.add("active");
const inactive = () => formRowImageEl.classList.remove("active");
const prevents = (e) => e.preventDefault();

// Prevent default behaving when these event listeners happen
["dragenter", "dragover", "dragleave", "drop"].forEach(evName => {
    formRowImageEl.addEventListener(evName, prevents);
});

// Add active class to change border color
["dragenter", "dragover"].forEach(evName => {
    formRowImageEl.addEventListener(evName, active);
});

// Remove active class
["dragleave", "drop"].forEach(evName => {
    formRowImageEl.addEventListener(evName, inactive);
});

// Random ticket number generator
function generateRandomTicketNumber() {
    let ticketNum = "0";
    for(let i = 0; i < 4; i++) {
        ticketNum += Math.floor(Math.random() * 10);
    }
    return ticketNum;
}

function handleAvatarFile() {
  const avatarResult = validateAvatar(avatarInputEl.files[0]);

    if (avatarResult.isValid) {
        setDropzoneLoaded(avatarInputEl.files[0]);
    } else {
        setDropzoneError(avatarResult.msg);
        avatarInputEl.value = ""; 
    }
}

function setDropzoneEmpty() {
    avatarImage.src = "./assets/images/image-avatar.jpg";
    avatarPreviewEl.classList.remove("show")
    emptyStateWrapperEl.classList.remove("hide");
    infoWrapperEl.classList.remove("hide");
    avatarDataUrl = "";
    clearAvatarError();
}

function setDropzoneLoaded(file) {
    const reader = new FileReader();
    reader.onload = () => {
        avatarImage.src = reader.result;
        avatarDataUrl = reader.result;
    }
    reader.readAsDataURL(file);
    avatarPreviewEl.classList.add("show")
    emptyStateWrapperEl.classList.add("hide");
    infoWrapperEl.classList.remove("hide");
    clearAvatarError();
}

function setDropzoneError(msg) {
    avatarPreviewEl.classList.remove("show")
    emptyStateWrapperEl.classList.remove("hide");
    infoWrapperEl.classList.add("hide");
    fileUploadErrMsgEl.textContent = msg;
    fileUploadErrMsgEl.parentElement.classList.add("show");
}

function validateAvatar(file) {
    const allowedTypes = ["image/jpeg", "image/png"];
    if(!file) {
        return {isValid: false, msg: MSG.avatarEmpty}
    }
    else if (file.size > MAX_BYTES) {
        return {isValid: false, msg: MSG.avatarSize}
    } else if(!allowedTypes.includes(file.type)) {
        return {isValid: false, msg: MSG.avatarType}
    } else {
        return {isValid: true, msg: null}
    }
}

// Empty input check
function validateFormInput(input) {
    return input.value.trim() !== "";
}

function validateEmailFormat(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email.value.trim());
}

function renderAllErrors(formErrors, avatarCheckResult) {
    textInputEls.forEach(clearError);
    formErrors.forEach(err => showError(err.input, err.msg));
    const {isValid, msg} = avatarCheckResult;
    if(!isValid) setDropzoneError(msg);

    const srSummary = formErrors.map(error => {
        return `${error.input.labels[0].textContent}: ${error.msg}`;
    });

    if(!isValid) {
        srSummary.push(`Avatar: ${msg}`);
    }

    srErrorAnnouncementEl.textContent = `${srSummary.length} ${srSummary.length === 1 ? "error" : "errors"}. ${srSummary.join("; ")}`;
}

function generateTicket(userData) {
    const {fullname, email, githubName, avatarImg} = userData;
    //hide form section, display ticket section
    ticketFormSectionEl.classList.add("hide");
    ticketSectionEl.classList.add("show");
    // fill the data from the from
    usernameSpanEl.textContent = fullname;
    userEmailEl.textContent = email;
    ticketAvatarImgEl.src = avatarImg;
    usernameOnTicketEl.textContent = fullname;
    githubUsernameEl.textContent = "@" + githubName;
    ticketNumEl.textContent = "#" + generateRandomTicketNumber();
    sectionTitleEl.focus();
    // announce to screen readers the ticket has been generated
    srStatusAnnouncementEl.textContent = `Congrats, ${fullname}. We've emailed your ticket to ${email} and will send updates in the run up to the event.`
}

avatarInputEl.addEventListener("change", handleAvatarFile);

uploadBtnEl.addEventListener("click", function() {
    avatarInputEl.click();
});

formRowImageEl.addEventListener("drop", function(e) { 
    avatarInputEl.files = e.dataTransfer.files;
    handleAvatarFile();
});

removeBtnEl.addEventListener("click", function() {
    avatarInputEl.value = "";
    setDropzoneEmpty();
    srStatusAnnouncementEl.textContent = "Avatar image removed.";
    uploadBtnEl.focus();
});

changeAvatarImgEl.addEventListener("click", function() {
    avatarInputEl.click();
});

ticketFormEl.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const isAvatarImgValid = validateAvatar(avatarInputEl.files[0]);
    const isFullNameValid = validateFormInput(fullNameInputEl);
    const isGithubNameValid = validateFormInput(githubNameInputEl);
    const isEmailFilled = validateFormInput(emailInputEl);
    const isEmailValid = validateEmailFormat(emailInputEl);
   
    const allChecksPassed = isAvatarImgValid.isValid && isFullNameValid && isEmailFilled && isEmailValid && isGithubNameValid;

    const formErrors = [];
    if (!isFullNameValid)  formErrors.push({ input: fullNameInputEl, msg: MSG.fullNameEmpty });
    if (!isEmailFilled) formErrors.push({ input: emailInputEl, msg: MSG.emailEmpty });
    else if (!isEmailValid) formErrors.push({ input: emailInputEl, msg: MSG.emailInvalid });
    if (!isGithubNameValid) formErrors.push({ input: githubNameInputEl, msg: MSG.githubEmpty });

    if (allChecksPassed) {
        const userFormData = {
            fullname: fullNameInputEl.value.trim(),
            email: emailInputEl.value.trim(),
            githubName: githubNameInputEl.value.trim(),
            avatarImg: avatarDataUrl,
        }
        // Generated conference ticket
        generateTicket(userFormData);            
    } else { 
        // Display errors and correct messages
        renderAllErrors(formErrors, isAvatarImgValid);
    }
});
