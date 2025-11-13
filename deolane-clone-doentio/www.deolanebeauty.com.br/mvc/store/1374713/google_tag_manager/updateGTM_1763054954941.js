	var updateData = {"visitorLoginState":"No","visitorId":"7vnjtk0jk5o9r107agqb34d54a","visitorSessionID":"7vnjtk0jk5o9r107agqb34d54a","visitorType":"new customer","visitorLifetimeValue":0};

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
