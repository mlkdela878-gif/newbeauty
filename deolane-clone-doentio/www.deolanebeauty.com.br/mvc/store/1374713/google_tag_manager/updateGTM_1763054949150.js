	var updateData = {"visitorLoginState":"No","visitorId":"s5hkdklmda8cl88fborrm61nvm","visitorSessionID":"s5hkdklmda8cl88fborrm61nvm","visitorType":"new customer","visitorLifetimeValue":0};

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
