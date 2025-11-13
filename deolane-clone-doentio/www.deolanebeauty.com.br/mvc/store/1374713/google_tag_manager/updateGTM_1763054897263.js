	var updateData = {"visitorLoginState":"No","visitorId":"932a84dp4hi0hcdo0b9q9rhtd8","visitorSessionID":"932a84dp4hi0hcdo0b9q9rhtd8","visitorType":"new customer","visitorLifetimeValue":0};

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
