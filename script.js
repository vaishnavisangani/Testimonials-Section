
const testimonials = [
    {
        name: "Sophia Williams",
        role: "Product Designer",
        image: "https://i.pravatar.cc/100?img=47",
        rating: 5,
        review: "An incredible experience from start to finish. Everything was smooth, professional and beyond my expectations."
    },
    {
        name: "James Anderson",
        role: "Software Engineer",
        image: "https://i.pravatar.cc/100?img=12",
        rating: 5,
        review: "The quality and attention to detail were outstanding. I would definitely recommend this experience to others."
    },
    {
        name: "Olivia Martinez",
        role: "Marketing Specialist",
        image: "https://i.pravatar.cc/100?img=44",
        rating: 5,
        review: "Everything exceeded my expectations. The experience was seamless, creative and incredibly user-friendly."
    },
    {
        name: "Daniel Smith",
        role: "Business Owner",
        image: "https://i.pravatar.cc/100?img=13",
        rating: 4,
        review: "A fantastic experience with excellent service. The entire process was simple, efficient and reliable."
    },
    {
        name: "Emma Johnson",
        role: "UI/UX Designer",
        image: "https://i.pravatar.cc/100?img=49",
        rating: 5,
        review: "Beautiful work and a wonderful experience. I appreciate the creativity, professionalism and smooth execution."
    }
];

let currentIndex = 0;
let autoSlide;

const card = document.getElementById("testimonialCard");
const nameElement = document.getElementById("customerName");
const roleElement = document.getElementById("customerRole");
const imageElement = document.getElementById("customerImage");
const reviewElement = document.getElementById("reviewText");
const countElement = document.getElementById("reviewCount");
const pagination = document.getElementById("pagination");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function createPagination() {
    pagination.innerHTML = "";

    testimonials.forEach((_, index) => {
        const dot = document.createElement("span");

        dot.addEventListener("click", () => {
            showTestimonial(index);
            resetAutoSlide();
        });

        pagination.appendChild(dot);
    });
}

function showTestimonial(index) {
    currentIndex = (index + testimonials.length) % testimonials.length;

    const testimonial = testimonials[currentIndex];

    card.style.opacity = "0";
    card.style.transform = "translateY(12px)";

    setTimeout(() => {
        nameElement.textContent = testimonial.name;
        roleElement.textContent = testimonial.role;
        imageElement.src = testimonial.image;
        imageElement.alt = testimonial.name;
        reviewElement.textContent = testimonial.review;

        document.querySelector(".stars").textContent =
            "★".repeat(testimonial.rating) +
            "☆".repeat(5 - testimonial.rating);

        countElement.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(testimonials.length).padStart(2, "0")}`;

        document.querySelectorAll("#pagination span").forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 200);
}

nextBtn.addEventListener("click", () => {
    showTestimonial(currentIndex + 1);
    resetAutoSlide();
});

prevBtn.addEventListener("click", () => {
    showTestimonial(currentIndex - 1);
    resetAutoSlide();
});

function startAutoSlide() {
    autoSlide = setInterval(() => {
        showTestimonial(currentIndex + 1);
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}

createPagination();
showTestimonial(0);
startAutoSlide();

card.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});

card.addEventListener("mouseleave", () => {
    startAutoSlide();
});
