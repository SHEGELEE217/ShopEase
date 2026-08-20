export function showToast(
    message,
    type = "success"
) {

    const toast =
        document.createElement("div");

    toast.className =
        `toast toast-${type}`;

    toast.innerHTML = `

        <span>${message}</span>

        <button
            class="toast-close"
            aria-label="Close notification"
        >
            ×
        </button>

    `;


    document.body.appendChild(toast);


    requestAnimationFrame(() => {

        toast.classList.add("show");

    });


    const closeButton =
        toast.querySelector(".toast-close");


    closeButton.addEventListener(
        "click",
        () => removeToast(toast)
    );


    setTimeout(() => {

        removeToast(toast);

    }, 3000);

}


function removeToast(toast) {

    toast.classList.remove("show");

    setTimeout(() => {

        toast.remove();

    }, 300);

}