console.log("javascript ready...");

//! Responsive Navigation BAR 🎉
const showMobileNav = () => {
	var navbar = document.getElementById("navbar");
	navbar.className === "navibar"
		? (navbar.className += " responsive")
		: (navbar.className = "navibar");
};

//! Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener("click", function (e) {
		e.preventDefault();
		const target = document.querySelector(this.getAttribute("href"));
		if (target) {
			target.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}
	});
});

//! Active Navigation Link on Scroll
window.addEventListener("scroll", () => {
	const sections = document.querySelectorAll("section");
	const navLinks = document.querySelectorAll('nav a[href^="#"]');

	let current = "";

	sections.forEach((section) => {
		const sectionTop = section.offsetTop;
		const sectionHeight = section.clientHeight;
		if (pageYOffset >= sectionTop - sectionHeight / 3) {
			current = section.getAttribute("id");
		}
	});

	navLinks.forEach((link) => {
		link.classList.remove("active");
		if (link.getAttribute("href") === "#" + current) {
			link.classList.add("active");
		}
	});
});

//! Notification Bell (kept for compatibility)
const notification = (pack) => {
	alert("notification checking..., please click OK to continue");
	return new Promise((success, failed) => {
		if (pack != "starterpack")
			failed(
				"your pack is not starterpack, please read the notes on js file",
			);
		setTimeout(() => {
			success("Notification Success! 👏");
		}, 1200);
	});
};

//! asynchronous trigger for notification bell
async function showPopup(params) {
	try {
		const popup = await notification(params);
		alert(popup);
	} catch (err) {
		alert(err);
	}
}
