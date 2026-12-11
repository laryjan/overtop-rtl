jQuery(function ($) {
    'use strict';

	// Preloader
	jQuery(window).on('load',function(){
		jQuery(".preloader").fadeOut(500);
	});

	// Header Sticky
	$(window).on('scroll', function() {
		if ($(this).scrollTop() >150){  
			$('.navbar-area').addClass("is-sticky");
		}
		else{
			$('.navbar-area').removeClass("is-sticky");
		}
	});

	// Mean Menu
	jQuery('.mean-menu').meanmenu({
		meanScreenWidth: "991"
	});

	// Main-slider
	$('.main-slider').owlCarousel({
		loop: true,
		rtl:true,
		nav: true,
		dots: false,
		autoplayHoverPause: true,
		autoplay: false,
		smartSpeed: 500,
		autoHeight:true,
		items: 1,
		navText: [
			"<i class='flaticon-left-arrow'></i>",
			"<i class='flaticon-right-arrow'></i>",
		],
	});
	$(".main-slider").on("translate.owl.carousel", function(){
		$(".slider-content span").removeClass("animate__animated animate__fadeInUp").css("opacity", "0");
		$(".slider-content h1").removeClass("animate__animated animate__fadeInUp").css("opacity", "0");
		$(".slider-content p").removeClass("animate__animated animate__fadeInUp").css("opacity", "0");
		$(".slider-content span").removeClass("animate__animated animate__fadeInRight").css("opacity", "0");
	});
	$(".main-slider").on("translated.owl.carousel", function(){
		$(".slider-content span").addClass("animate__animated animate__fadeInUp").css("opacity", "1");
		$(".slider-content h1").addClass("animate__animated animate__fadeInUp").css("opacity", "1");
		$(".slider-content p").addClass("animate__animated animate__fadeInUp").css("opacity", "1");
		$(".slider-content span").addClass("animate__animated animate__fadeInRight").css("opacity", "1");
	});
	
	// Room-slider
	$('.room-slider').owlCarousel({
		loop: true,
		nav: true,
		items: 1,
		rtl:true,
		dots: false,
		autoplay: true,
		smartSpeed: 1000,
		autoplayHoverPause: true,
		navText: [
			"<i class='flaticon-left-arrow-key'></i>",
			"<i class='flaticon-keyboard-right-arrow-button'></i>",
		],

		responsive: {
			0: {
				items: 1
			},
			768: {
				items: 2
			},
			1200: {
				items: 3
			}
		},
	});

	// Video Popup
	$('.popup-youtube').magnificPopup({
		disableOn: 320,
		type: 'iframe',
		mainClass: 'mfp-fade',
		removalDelay: 160,
		preloader: false,
		fixedContentPos: false
	});
	
	//tabs
	$(document).ready(function() {
		$('#tabs li a').on('click', function(e) {
			$('#tabs li, #content .current').removeClass('current').removeClass('fadeInUp');
			$(this).parent().addClass('current');
			var currentTab = $(this).attr('href');
			$(currentTab).addClass('current fadeInUp');
			e.preventDefault();
		});
	});

	// Feedback Carousel
	var $imagesSlider = $(".feedback-slides .client-feedback>div"),
	$thumbnailsSlider = $(".client-thumbnails>div");

	// images options
	$imagesSlider.slick({
		speed:300,
		rtl:true,
		slidesToShow:1,
		slidesToScroll:1,
		cssEase:'linear',
		fade:true,
		autoplay: true,
		draggable:true,
		asNavFor:".client-thumbnails>div",
		prevArrow:'.client-feedback .prev-arrow',
		nextArrow:'.client-feedback .next-arrow'
	});

	// Thumbnails options
	$thumbnailsSlider.slick({
		speed:300,
		slidesToShow:5,
		slidesToScroll:1,
		cssEase:'linear',
		rtl:true,
		autoplay: true,
		centerMode:true,
		draggable:false,
		focusOnSelect:true,
		asNavFor:".feedback-slides .client-feedback>div",
		prevArrow:'.client-thumbnails .prev-arrow',
		nextArrow:'.client-thumbnails .next-arrow',
	});
	var $caption = $('.feedback-slides .caption');

	var captionText = $('.client-feedback .slick-current img').attr('alt');
	updateCaption(captionText);
	$imagesSlider.on('beforeChange', function(event, slick, currentSlide, nextSlide){
		$caption.addClass('hide');
	});

	$imagesSlider.on('afterChange', function(event, slick, currentSlide, nextSlide){
		captionText = $('.client-feedback .slick-current img').attr('alt');
		updateCaption(captionText);
	});

	function updateCaption(text) {
		// if empty, add a no breaking space
		if (text === '') {
			text = '&nbsp;';
		}
		$caption.html(text);
		$caption.removeClass('hide');
	}

	// Partner Slider
	$('.partner-slider') .owlCarousel ({
		loop: true,
		autoplay:true,
		nav: false,
		margin: 30,
		rtl:true,
		mouseDrag: true,
		autoplayHoverPause: true,
		responsiveClass: true,
		dots: false,
		responsive:{
			0:{
				items:2,
			},
			768:{
				items:4,
			},
			1200:{
				items:4,
			}
		}
	})
	
	// Counter Up Number JS
	$('.counter').counterUp({
		delay: 20,
		time: 5000
	});
	
	// Gallery-slider
	$('.gallery-slider').owlCarousel({
		loop: true,
		nav: false,
		rtl:true,
		items: 1,
		dots: true,
		autoplay: false,
		smartSpeed: 1000,
		autoplayHoverPause: true,

		responsive: {
			0: {
				items: 1
			},
			768: {
				items: 2
			},
			1200: {
				items: 3
			}
		},
	});
	
	// Date Picker
	$( function() {
		$( "#datepicker, #check-datepicker" ).datepicker();
	});

	// Image-slider
	$('.image-slider').owlCarousel({
		loop: true,
		nav: true,
		items: 1,
		margin: 30,
		rtl:true,
		dots: false,
		autoplay: true,
		smartSpeed: 1000,
		autoplayHoverPause: true,
		navText: [
			"<i class='flaticon-left-arrow-key'></i>",
			"<i class='flaticon-keyboard-right-arrow-button'></i>",
		],

		responsive: {
			0: {
				items: 1
			},
			768: {
				items: 2
			},
			1200: {
				items: 1
			}
		},
	});
	
	// Check distance to top and display back-to-top.
	jQuery( window ).on('scroll', function() {
		if ( $( this ).scrollTop() > 800 ) {
			$( '.back-to-top' ).addClass( 'show-back-to-top' );
		} else {
			$( '.back-to-top' ).removeClass( 'show-back-to-top' );
		}
	});
	$('.back-to-top').on('click', function() {
		$("html, body").animate({ scrollTop: "0" },  500);
	});
	
	// Blog-slider
	$('.blog-slider').owlCarousel({
		loop: true,
		nav: true,
		items: 1,
		margin: 30,
		rtl:true,
		dots: false,
		autoplay: true,
		smartSpeed: 1000,
		autoplayHoverPause: true,
		navText: [
			"<i class='flaticon-left-arrow-key'></i>",
			"<i class='flaticon-keyboard-right-arrow-button'></i>",
		],

		responsive: {
			0: {
				items: 1
			},
			768: {
				items: 2
			},
			1200: {
				items: 3
			}
		},
	});
	
	// Popup Gallery
	$('.popup-btn').magnificPopup({
		type: 'image',
		gallery:{
			enabled:true
		}
	});
	
	// MixItUp JS
	try {
        var mixer = mixitup('#Container', {
            controls: {
                toggleDefault: 'none'
            }
        });
    } catch (err) {}
	
	// FAQ Accordion
	$(function() {
		$('.accordion').find('.accordion-title').on('click', function(){
			// Adds Active Class
			$(this).toggleClass('active');
			// Expand or Collapse This Panel
			$(this).next().slideToggle('fast');
			// Hide The Other Panels
			$('.accordion-content').not($(this).next()).slideUp('fast');
			// Removes Active Class From Other Titles
			$('.accordion-title').not($(this)).removeClass('active');		
		});
	});

	// Popular-slider
	$('.popular-slider').owlCarousel({
		loop: true,
		nav: true,
		items: 1,
		rtl:true,
		dots: false,
		autoplay: true,
		smartSpeed: 1000,
		autoplayHoverPause: true,
		navText: [
			"<i class='fa fa-arrow-left'></i>",
			"<i class='fa fa-arrow-right'></i>",
		],

		responsive: {
			0: {
				items: 1
			},
			768: {
				items: 2
			},
			1200: {
				items: 3
			}
		},
	});
	
	// Image-list
	$('.image-list').owlCarousel({
		loop: true,
		nav: false,
		items: 1,
		margin: 5,
		rtl:true,
		dots: false,
		autoplay: true,
		smartSpeed: 1000,
		autoplayHoverPause: true,
		
		responsive: {
			0: {
				items: 6
			},
			768: {
				items: 6
			},
			1200: {
				items: 6
			}
		},
	});

	// Nice Select JS
	$('select').niceSelect();
	
	// Count Time 
	function makeTimer() {
		var endTime = new Date("September 30, 2027 17:00:00 PDT");
		var endTime = (Date.parse(endTime)) / 1000;
		var now = new Date();
		var now = (Date.parse(now) / 1000);
		var timeLeft = endTime - now;
		var days = Math.floor(timeLeft / 86400); 
		var hours = Math.floor((timeLeft - (days * 86400)) / 3600);
		var minutes = Math.floor((timeLeft - (days * 86400) - (hours * 3600 )) / 60);
		var seconds = Math.floor((timeLeft - (days * 86400) - (hours * 3600) - (minutes * 60)));
		if (hours < "10") { hours = "0" + hours; }
		if (minutes < "10") { minutes = "0" + minutes; }
		if (seconds < "10") { seconds = "0" + seconds; }
		$("#days").html(days + "<span>Days</span>");
		$("#hours").html(hours + "<span>Hours</span>");
		$("#minutes").html(minutes + "<span>Minutes</span>");
		$("#seconds").html(seconds + "<span>Seconds</span>");
	}
	setInterval(function() { makeTimer(); }, 1000);
	
	// Subscribe form
	$(".newsletter-form").validator().on("submit", function (event) {
		if (event.isDefaultPrevented()) {
		// handle the invalid form...
			formErrorSub();
			submitMSGSub(false, "Please enter your email correctly.");
		} else {
			// everything looks good!
			event.preventDefault();
		}
	});
	function callbackFunction (resp) {
		if (resp.result === "success") {
			formSuccessSub();
		}
		else {
			formErrorSub();
		}
	}
	function formSuccessSub(){
		$(".newsletter-form")[0].reset();
		submitMSGSub(true, "Thank you for subscribing!");
		setTimeout(function() {
			$("#validator-newsletter").addClass('hide');
		}, 4000)
	}
	function formErrorSub(){
		$(".newsletter-form").addClass("animated shake");
		setTimeout(function() {
			$(".newsletter-form").removeClass("animated shake");
		}, 1000)
	}
	function submitMSGSub(valid, msg){
		if(valid){
			var msgClasses = "validation-success";
		} else {
			var msgClasses = "validation-danger";
		}
		$("#validator-newsletter").removeClass().addClass(msgClasses).text(msg);
	}
	
	// AJAX MailChimp
	$(".newsletter-form").ajaxChimp({
		url: "https://envytheme.us20.list-manage.com/subscribe/post?u=60e1ffe2e8a68ce1204cd39a5&amp;id=42d6d188d9", // Your url MailChimp
		callback: callbackFunction
	});

}(jQuery));