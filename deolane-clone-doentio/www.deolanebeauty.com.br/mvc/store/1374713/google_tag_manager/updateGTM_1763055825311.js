	var updateData = {"visitorLoginState":"No","visitorId":"dlp0bgno9p3eksue9girfmilie","visitorSessionID":"dlp0bgno9p3eksue9girfmilie","visitorType":"new customer","visitorLifetimeValue":0};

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
