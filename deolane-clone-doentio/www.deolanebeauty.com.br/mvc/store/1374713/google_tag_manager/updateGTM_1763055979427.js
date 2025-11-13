	var updateData = {"visitorLoginState":"No","visitorId":"q95rdsh3d2s63bbo2qg1db3ovv","visitorSessionID":"q95rdsh3d2s63bbo2qg1db3ovv","visitorType":"new customer","visitorLifetimeValue":0};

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
