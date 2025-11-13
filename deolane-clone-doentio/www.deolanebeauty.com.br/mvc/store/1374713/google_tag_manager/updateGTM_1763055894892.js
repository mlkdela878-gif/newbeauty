	var updateData = {"visitorLoginState":"No","visitorId":"gvmo3n6lit3npqadlan4uj3t3f","visitorSessionID":"gvmo3n6lit3npqadlan4uj3t3f","visitorType":"new customer","visitorLifetimeValue":0};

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
