	var updateData = {"visitorLoginState":"No","visitorId":"8fi5vhr1tvk6s83ffmuvol3gd6","visitorSessionID":"8fi5vhr1tvk6s83ffmuvol3gd6","visitorType":"new customer","visitorLifetimeValue":0};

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
