	var updateData = {"visitorLoginState":"No","visitorId":"31fkbhf80mf150hm1a8hcaoqs7","visitorSessionID":"31fkbhf80mf150hm1a8hcaoqs7","visitorType":"new customer","visitorLifetimeValue":0};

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
