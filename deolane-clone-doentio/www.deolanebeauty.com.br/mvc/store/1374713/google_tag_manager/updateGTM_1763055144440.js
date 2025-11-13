	var updateData = {"visitorLoginState":"No","visitorId":"0o2lcnk6hg2a0m84o81fdak791","visitorSessionID":"0o2lcnk6hg2a0m84o81fdak791","visitorType":"new customer","visitorLifetimeValue":0};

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
