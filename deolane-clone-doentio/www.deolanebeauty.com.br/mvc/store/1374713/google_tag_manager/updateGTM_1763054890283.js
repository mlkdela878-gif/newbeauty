	var updateData = {"visitorLoginState":"No","visitorId":"9fpu3alrd6a5v49mfsr35hu9el","visitorSessionID":"9fpu3alrd6a5v49mfsr35hu9el","visitorType":"new customer","visitorLifetimeValue":0};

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
