	var updateData = {"visitorLoginState":"No","visitorId":"rbmsak1eeuvg5hpjs073vkcsus","visitorSessionID":"rbmsak1eeuvg5hpjs073vkcsus","visitorType":"new customer","visitorLifetimeValue":0};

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
