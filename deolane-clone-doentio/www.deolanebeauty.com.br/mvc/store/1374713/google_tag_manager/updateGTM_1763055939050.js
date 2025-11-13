	var updateData = {"visitorLoginState":"No","visitorId":"of9vllduiiq2kn1t2b8v2fdp3h","visitorSessionID":"of9vllduiiq2kn1t2b8v2fdp3h","visitorType":"new customer","visitorLifetimeValue":0};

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
