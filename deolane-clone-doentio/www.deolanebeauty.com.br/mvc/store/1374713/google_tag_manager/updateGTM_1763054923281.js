	var updateData = {"visitorLoginState":"No","visitorId":"9inrpacfbmlem819va0088ka6r","visitorSessionID":"9inrpacfbmlem819va0088ka6r","visitorType":"new customer","visitorLifetimeValue":0};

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
