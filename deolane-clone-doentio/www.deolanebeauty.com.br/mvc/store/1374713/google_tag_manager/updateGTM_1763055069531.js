	var updateData = {"visitorLoginState":"No","visitorId":"v56o055gr7lif5r5fqd7l1u0e7","visitorSessionID":"v56o055gr7lif5r5fqd7l1u0e7","visitorType":"new customer","visitorLifetimeValue":0};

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
