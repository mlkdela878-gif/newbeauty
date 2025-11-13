	var updateData = {"visitorLoginState":"No","visitorId":"lje9tm4d4lot3dl99ih8ilq1am","visitorSessionID":"lje9tm4d4lot3dl99ih8ilq1am","visitorType":"new customer","visitorLifetimeValue":0};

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
