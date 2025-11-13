	var updateData = {"visitorLoginState":"No","visitorId":"mqieervem124ppircbp1br133j","visitorSessionID":"mqieervem124ppircbp1br133j","visitorType":"new customer","visitorLifetimeValue":0};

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
