	var updateData = {"visitorLoginState":"No","visitorId":"i9gn6r2ekp2254nkgdega3mmf9","visitorSessionID":"i9gn6r2ekp2254nkgdega3mmf9","visitorType":"new customer","visitorLifetimeValue":0};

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
