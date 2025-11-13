	var updateData = {"visitorLoginState":"No","visitorId":"t0ob1n0hm7ot2f259633j68inf","visitorSessionID":"t0ob1n0hm7ot2f259633j68inf","visitorType":"new customer","visitorLifetimeValue":0};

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
