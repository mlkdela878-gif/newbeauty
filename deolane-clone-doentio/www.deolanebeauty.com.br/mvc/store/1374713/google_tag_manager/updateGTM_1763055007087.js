	var updateData = {"visitorLoginState":"No","visitorId":"vlrqlh89t85d78r0s93evgrbis","visitorSessionID":"vlrqlh89t85d78r0s93evgrbis","visitorType":"new customer","visitorLifetimeValue":0};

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
