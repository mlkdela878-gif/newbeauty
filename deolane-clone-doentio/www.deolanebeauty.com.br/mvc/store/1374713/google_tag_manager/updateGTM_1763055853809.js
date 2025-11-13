	var updateData = {"visitorLoginState":"No","visitorId":"adu6pbrn5d1r1j5ugcu6q3p1nc","visitorSessionID":"adu6pbrn5d1r1j5ugcu6q3p1nc","visitorType":"new customer","visitorLifetimeValue":0};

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
