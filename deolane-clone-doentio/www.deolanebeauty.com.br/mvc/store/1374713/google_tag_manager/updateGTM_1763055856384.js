	var updateData = {"visitorLoginState":"No","visitorId":"jl236p0oj1770i2debnkpc5c4d","visitorSessionID":"jl236p0oj1770i2debnkpc5c4d","visitorType":"new customer","visitorLifetimeValue":0};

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
