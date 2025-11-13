	var updateData = {"visitorLoginState":"No","visitorId":"9i98rvnfc273hho19q96k3dnv8","visitorSessionID":"9i98rvnfc273hho19q96k3dnv8","visitorType":"new customer","visitorLifetimeValue":0};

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
