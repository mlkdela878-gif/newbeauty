	var updateData = {"visitorLoginState":"No","visitorId":"9gcajp24beoicbj4c6b2fal9dr","visitorSessionID":"9gcajp24beoicbj4c6b2fal9dr","visitorType":"new customer","visitorLifetimeValue":0};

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
