	var updateData = {"visitorLoginState":"No","visitorId":"51eqt1vlkb6ee1k5krnp09gmad","visitorSessionID":"51eqt1vlkb6ee1k5krnp09gmad","visitorType":"new customer","visitorLifetimeValue":0};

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
