	var updateData = {"visitorLoginState":"No","visitorId":"a3fusc2g3jrss80u0ielac2qag","visitorSessionID":"a3fusc2g3jrss80u0ielac2qag","visitorType":"new customer","visitorLifetimeValue":0};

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
