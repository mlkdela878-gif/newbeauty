	var updateData = {"visitorLoginState":"No","visitorId":"069aqrp22kn87ikttr071tdeep","visitorSessionID":"069aqrp22kn87ikttr071tdeep","visitorType":"new customer","visitorLifetimeValue":0};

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
