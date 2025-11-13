	var updateData = {"visitorLoginState":"No","visitorId":"gpl3tq4c64jm67gcidb41lue8u","visitorSessionID":"gpl3tq4c64jm67gcidb41lue8u","visitorType":"new customer","visitorLifetimeValue":0};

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
