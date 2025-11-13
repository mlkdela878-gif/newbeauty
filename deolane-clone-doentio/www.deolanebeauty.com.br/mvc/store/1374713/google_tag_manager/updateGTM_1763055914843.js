	var updateData = {"visitorLoginState":"No","visitorId":"ctqm66cbcs0nelmcbjgtleartq","visitorSessionID":"ctqm66cbcs0nelmcbjgtleartq","visitorType":"new customer","visitorLifetimeValue":0};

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
