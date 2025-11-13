	var updateData = {"visitorLoginState":"No","visitorId":"j57tqhra8krvcmb4r091lrqp9s","visitorSessionID":"j57tqhra8krvcmb4r091lrqp9s","visitorType":"new customer","visitorLifetimeValue":0};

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
