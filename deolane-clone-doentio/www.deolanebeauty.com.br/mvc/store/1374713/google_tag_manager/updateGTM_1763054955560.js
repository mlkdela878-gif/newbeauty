	var updateData = {"visitorLoginState":"No","visitorId":"kmo9jsl4d3iub5n3vvokkr3jq5","visitorSessionID":"kmo9jsl4d3iub5n3vvokkr3jq5","visitorType":"new customer","visitorLifetimeValue":0};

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
