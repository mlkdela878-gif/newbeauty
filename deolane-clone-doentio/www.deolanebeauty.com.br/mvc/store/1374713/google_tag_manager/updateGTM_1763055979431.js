	var updateData = {"visitorLoginState":"No","visitorId":"pie1r8psrthhmuvf950fghf9dd","visitorSessionID":"pie1r8psrthhmuvf950fghf9dd","visitorType":"new customer","visitorLifetimeValue":0};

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
