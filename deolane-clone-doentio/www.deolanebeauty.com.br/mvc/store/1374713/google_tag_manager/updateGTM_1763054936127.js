	var updateData = {"visitorLoginState":"No","visitorId":"p1f5duf3g1g18e85gvl5juaq9h","visitorSessionID":"p1f5duf3g1g18e85gvl5juaq9h","visitorType":"new customer","visitorLifetimeValue":0};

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
