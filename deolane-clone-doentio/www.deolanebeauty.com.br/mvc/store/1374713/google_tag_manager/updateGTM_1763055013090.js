	var updateData = {"visitorLoginState":"No","visitorId":"r34bap4raek1jtgjsjf5r79c2s","visitorSessionID":"r34bap4raek1jtgjsjf5r79c2s","visitorType":"new customer","visitorLifetimeValue":0};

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
