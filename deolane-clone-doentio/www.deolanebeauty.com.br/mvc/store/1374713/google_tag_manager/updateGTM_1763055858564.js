	var updateData = {"visitorLoginState":"No","visitorId":"hrapqcevsqvhmh2usjr28lpjev","visitorSessionID":"hrapqcevsqvhmh2usjr28lpjev","visitorType":"new customer","visitorLifetimeValue":0};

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
