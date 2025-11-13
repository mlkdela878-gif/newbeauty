	var updateData = {"visitorLoginState":"No","visitorId":"lfnh5r50v8rmba9g06arv43llh","visitorSessionID":"lfnh5r50v8rmba9g06arv43llh","visitorType":"new customer","visitorLifetimeValue":0};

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
