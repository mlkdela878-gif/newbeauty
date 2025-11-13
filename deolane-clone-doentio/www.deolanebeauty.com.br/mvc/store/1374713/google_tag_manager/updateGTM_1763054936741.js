	var updateData = {"visitorLoginState":"No","visitorId":"46lringc0n1nikos69oeofqmuo","visitorSessionID":"46lringc0n1nikos69oeofqmuo","visitorType":"new customer","visitorLifetimeValue":0};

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
