	var updateData = {"visitorLoginState":"No","visitorId":"74e5i4q8qhmp4jsekeb7i4o81s","visitorSessionID":"74e5i4q8qhmp4jsekeb7i4o81s","visitorType":"new customer","visitorLifetimeValue":0};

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
