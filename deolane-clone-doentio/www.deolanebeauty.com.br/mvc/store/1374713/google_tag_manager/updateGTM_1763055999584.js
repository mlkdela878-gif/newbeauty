	var updateData = {"visitorLoginState":"No","visitorId":"nbo7bbucvjvicc7gv44sfjtl6s","visitorSessionID":"nbo7bbucvjvicc7gv44sfjtl6s","visitorType":"new customer","visitorLifetimeValue":0};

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
