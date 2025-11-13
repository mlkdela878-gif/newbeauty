	var updateData = {"visitorLoginState":"No","visitorId":"64d0orrcje2haa8ffbf7olnadk","visitorSessionID":"64d0orrcje2haa8ffbf7olnadk","visitorType":"new customer","visitorLifetimeValue":0};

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
