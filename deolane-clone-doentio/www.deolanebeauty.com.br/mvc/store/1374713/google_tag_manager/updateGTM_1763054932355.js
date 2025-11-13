	var updateData = {"visitorLoginState":"No","visitorId":"7i8363cddb2uk5ratnsq75cqo3","visitorSessionID":"7i8363cddb2uk5ratnsq75cqo3","visitorType":"new customer","visitorLifetimeValue":0};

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
