	var updateData = {"visitorLoginState":"No","visitorId":"f0tkm78nr77hd3dqgmgutpognu","visitorSessionID":"f0tkm78nr77hd3dqgmgutpognu","visitorType":"new customer","visitorLifetimeValue":0};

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
