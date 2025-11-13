	var updateData = {"visitorLoginState":"No","visitorId":"4tds3su6hp10dgqm5socbodct4","visitorSessionID":"4tds3su6hp10dgqm5socbodct4","visitorType":"new customer","visitorLifetimeValue":0};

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
