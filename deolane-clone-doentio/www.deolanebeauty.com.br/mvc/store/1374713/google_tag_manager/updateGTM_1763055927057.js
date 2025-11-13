	var updateData = {"visitorLoginState":"No","visitorId":"2o9sptl2tumtkdo0o044h6pkkk","visitorSessionID":"2o9sptl2tumtkdo0o044h6pkkk","visitorType":"new customer","visitorLifetimeValue":0};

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
