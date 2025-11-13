	var updateData = {"visitorLoginState":"No","visitorId":"pmc4i1uh3bt6rbh4uj146nuldv","visitorSessionID":"pmc4i1uh3bt6rbh4uj146nuldv","visitorType":"new customer","visitorLifetimeValue":0};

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
