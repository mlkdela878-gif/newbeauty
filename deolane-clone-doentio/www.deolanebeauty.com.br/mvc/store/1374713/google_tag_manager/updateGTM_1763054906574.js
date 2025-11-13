	var updateData = {"visitorLoginState":"No","visitorId":"g75jda54dtmlo06lqisqtf0iu8","visitorSessionID":"g75jda54dtmlo06lqisqtf0iu8","visitorType":"new customer","visitorLifetimeValue":0};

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
