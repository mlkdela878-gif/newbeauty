	var updateData = {"visitorLoginState":"No","visitorId":"69t18f08a7cekejspap8jv5ugf","visitorSessionID":"69t18f08a7cekejspap8jv5ugf","visitorType":"new customer","visitorLifetimeValue":0};

window.onload = function() {
	var eventObj = {
	"event": "tray.updateGTM"
	};
	updateData = jQuery.extend(updateData, {
		"siteSearchFrom": document.referrer
	});
	dataLayer.push(jQuery.extend(eventObj, updateData));

	console.info('[DataLayer] UpdateGTM executed.')
};
