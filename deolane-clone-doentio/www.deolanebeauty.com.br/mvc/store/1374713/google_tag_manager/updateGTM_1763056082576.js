	var updateData = {"visitorLoginState":"No","visitorId":"p7tgtv6rk5rst2ri7hl2k872tb","visitorSessionID":"p7tgtv6rk5rst2ri7hl2k872tb","visitorType":"new customer","visitorLifetimeValue":0};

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
