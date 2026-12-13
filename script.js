// FASHION IMAGE SLIDER

const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function showNextSlide() {

    // Remove active class from current image
    slides[currentSlide].classList.remove("active");

    // Move to the next image
    currentSlide++;

    // Return to the first image after the last
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    // Display the next image
    slides[currentSlide].classList.add("active");
}

// Change image every 3 seconds
if (slides.length > 1) {
    setInterval(showNextSlide, 5000);
}

// CUSTOMER ORDER BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect customer information
        const name = document.getElementById("customerName").value;
        const phone = document.getElementById("customerPhone").value;
        const location = document.getElementById("customerLocation").value;

        // Collect outfit information
        const category = document.getElementById("customerCategory").value;
        const outfit = document.getElementById("outfitType").value;
        const fabric = document.getElementById("fabric").value;
        const design = document.getElementById("designDescription").value;

        // Collect body measurements
        const size = document.getElementById("clothingSize").value;
        const width = document.getElementById("width").value;
        const shoulder = document.getElementById("shoulder").value;
        const bust = document.getElementById("bust").value;
        const waist = document.getElementById("waist").value;
        const hip = document.getElementById("hip").value;

        // Collect order information
        const quantity = document.getElementById("quantity").value;
        const date = document.getElementById("completionDate").value;
        const instructions = document.getElementById("instructions").value;

        // Prepare WhatsApp order message
        const message = `
*NEW ORDER - MYIRUBA SERVICES SL LTD (TAILORING SHOP)*

*CUSTOMER INFORMATION*
Name: ${name}
Phone: ${phone}
Location: ${location}

*CUSTOMER CATEGORY*
${category}

*OUTFIT DETAILS*
Outfit: ${outfit}
Fabric: ${fabric || "Not specified"}
Design: ${design || "Not specified"}

*BODY MEASUREMENTS (INCHES)*
Clothing Size: ${size || "Not provided"}
Width: ${width || "Not provided"}
Shoulder: ${shoulder || "Not provided"}
Bust/Chest: ${bust || "Not provided"}
Waist: ${waist || "Not provided"}
Hip: ${hip || "Not provided"}

*ORDER INFORMATION*
Quantity: ${quantity}
Completion Date: ${date || "Not specified"}
Additional Instructions: ${instructions || "None"}

Thank you for choosing Ouzainatu's Tailoring Shop.
        `;

        // Open WhatsApp with the order
        const whatsappURL =
            "https://wa.me/23276585292?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });
}
