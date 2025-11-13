	var updateData = {"visitorLoginState":"No","visitorId":"3dfcilmvd8s1nd026vi68tdi7m","visitorSessionID":"3dfcilmvd8s1nd026vi68tdi7m","visitorType":"new customer","visitorLifetimeValue":0};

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
