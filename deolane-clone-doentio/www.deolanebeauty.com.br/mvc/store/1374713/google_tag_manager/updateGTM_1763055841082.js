	var updateData = {"visitorLoginState":"No","visitorId":"sfvou0k15jvh4f2d400sgfqvbh","visitorSessionID":"sfvou0k15jvh4f2d400sgfqvbh","visitorType":"new customer","visitorLifetimeValue":0};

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
