	var updateData = {"visitorLoginState":"No","visitorId":"lt7ovu011dp3jdur1rj9rt0dga","visitorSessionID":"lt7ovu011dp3jdur1rj9rt0dga","visitorType":"new customer","visitorLifetimeValue":0};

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
