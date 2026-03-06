const elements = document.querySelectorAll(".scroll-animate");

function scrollAnimation() 
{
    const triggerBottom = window.innerHeight * 0.85;

    elements.forEach(element =>
    {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) 
        {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", scrollAnimation);
scrollAnimation();

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => 
{

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode"))
    {
        themeButton.textContent = "☀️";
    }
    else 
    {
        themeButton.textContent = "🌙";
    }

});