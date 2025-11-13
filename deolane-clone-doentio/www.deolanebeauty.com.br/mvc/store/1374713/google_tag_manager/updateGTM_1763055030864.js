	var updateData = {"visitorLoginState":"No","visitorId":"e0bd7ov5ubk7tr5uncjheaiiuh","visitorSessionID":"e0bd7ov5ubk7tr5uncjheaiiuh","visitorType":"new customer","visitorLifetimeValue":0};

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
