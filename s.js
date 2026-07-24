// Smooth scrolling for navigation links

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        let target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});


// Active navigation link on scroll

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("nav ul li a");


window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        let sectionTop = section.offsetTop - 100;

        if(scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#"+current){

            link.classList.add("active");

        }

    });

});


// Contact form message

let form = document.querySelector("form");


if(form){

    form.addEventListener("submit",function(e){

        e.preventDefault();

        alert(
            "Thank you for contacting me! I will reply soon."
        );

        form.reset();

    });

}