	var updateData = {"visitorLoginState":"No","visitorId":"smi1950fuqs1bik4h7r72cbuhr","visitorSessionID":"smi1950fuqs1bik4h7r72cbuhr","visitorType":"new customer","visitorLifetimeValue":0};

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
