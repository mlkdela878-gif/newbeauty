	var updateData = {"visitorLoginState":"No","visitorId":"o4esvfj36nn3hfsah84jsdq7rs","visitorSessionID":"o4esvfj36nn3hfsah84jsdq7rs","visitorType":"new customer","visitorLifetimeValue":0};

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
