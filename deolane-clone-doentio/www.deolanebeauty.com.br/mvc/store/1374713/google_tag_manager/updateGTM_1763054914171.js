	var updateData = {"visitorLoginState":"No","visitorId":"0gsdv7hb861gcrkl5oesge9952","visitorSessionID":"0gsdv7hb861gcrkl5oesge9952","visitorType":"new customer","visitorLifetimeValue":0};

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
