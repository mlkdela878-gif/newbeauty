	var updateData = {"visitorLoginState":"No","visitorId":"s03vfttedaaskrbjtjr3tlpoev","visitorSessionID":"s03vfttedaaskrbjtjr3tlpoev","visitorType":"new customer","visitorLifetimeValue":0};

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
