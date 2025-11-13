	var updateData = {"visitorLoginState":"No","visitorId":"tkto070dith4aprbj8eoitfg4n","visitorSessionID":"tkto070dith4aprbj8eoitfg4n","visitorType":"new customer","visitorLifetimeValue":0};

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
