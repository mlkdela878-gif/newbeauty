	var updateData = {"visitorLoginState":"No","visitorId":"cqpishs5qdnuojlsjkb21nmlgu","visitorSessionID":"cqpishs5qdnuojlsjkb21nmlgu","visitorType":"new customer","visitorLifetimeValue":0};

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
