	var updateData = {"visitorLoginState":"No","visitorId":"c4amfa3k82o5kp02l205u30jsb","visitorSessionID":"c4amfa3k82o5kp02l205u30jsb","visitorType":"new customer","visitorLifetimeValue":0};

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
