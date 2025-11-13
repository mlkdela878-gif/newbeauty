	var updateData = {"visitorLoginState":"No","visitorId":"pcjm60ov48a5m8uomuq1qbuvbi","visitorSessionID":"pcjm60ov48a5m8uomuq1qbuvbi","visitorType":"new customer","visitorLifetimeValue":0};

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
