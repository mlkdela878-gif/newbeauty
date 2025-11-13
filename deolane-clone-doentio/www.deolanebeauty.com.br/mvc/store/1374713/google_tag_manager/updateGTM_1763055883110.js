	var updateData = {"visitorLoginState":"No","visitorId":"sf1lvu0tte698hid7l7q61hhrd","visitorSessionID":"sf1lvu0tte698hid7l7q61hhrd","visitorType":"new customer","visitorLifetimeValue":0};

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
