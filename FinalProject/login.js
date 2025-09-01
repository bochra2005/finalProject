
     const loginBtn = document.querySelector("#loginBtn");
        const signupBtn = document.querySelector("#signupBtn");
        const loginSection = document.querySelector("#loginSection");
        const signupSection = document.querySelector("#signupSection");
        const toggleButtons = document.querySelector("#toggleButtons");
        const Form = document.querySelector("#authForm");

        loginBtn.addEventListener("click", () => {
            loginBtn.classList.add("active");
            signupBtn.classList.remove("active");
            loginSection.classList.add("active");
            signupSection.classList.remove("active");
            toggleButtons.classList.remove("signup-active");
        });

        signupBtn.addEventListener("click", () => {
            signupBtn.classList.add("active");
            loginBtn.classList.remove("active");
            signupSection.classList.add("active");
            loginSection.classList.remove("active");
            toggleButtons.classList.add("signup-active");
        });

 