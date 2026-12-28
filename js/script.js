gsap.registerPlugin(ScrollTrigger);

gsap.defaults({
	duration: 1.2,
	ease: "power3.out"
});
/*Line stagger in*/
gsap.utils.toArray(".line, .bar").forEach(function(line) {
	gsap.from(line, {
		scaleX: 0,
		transformOrigin: "left",
		scrollTrigger: {
			trigger: line,
			start: "top 95%"
		}
	});
});
/*Big word rise*/
gsap.utils.toArray(".hero, .works, .tickets").forEach(function(section) {
	gsap.from(section.querySelectorAll(".word"), {
		yPercent: 110,
		stagger: 0.12,
		scrollTrigger: {
			trigger: section,
			start: "top 75%"
		}
	});
});
/*Photos in first section fade up*/
gsap.from(".photo", {
	opacity: 0,
	y: 40,
	stagger: 0.12,
	delay: 0.5
});
/*Diag line with scroll*/
gsap.from(".diagonal line", {
	strokeDashoffset: 1402,
	ease: "none",
	scrollTrigger: {
		trigger: ".diagonal",
		start: "top 80%",
		end: "bottom 50%",
		scrub: 1
	}
});
/*13 names rise*/
gsap.from(".ladder p", {
	yPercent: 110,
	stagger: 0.03,
	scrollTrigger: {
		trigger: ".ladder",
		start: "top 75%"
	}
});
/*Painting rows fade up*/
gsap.utils.toArray(".set").forEach(function(set) {
	gsap.from(set, {
		opacity: 0,
		y: 80,
		scrollTrigger: {
			trigger: set,
			start: "top 80%"
		}
	});
});
