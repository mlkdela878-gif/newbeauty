	var updateData = {"visitorLoginState":"No","visitorId":"p6734osqq11bh3ev7j0c2ghrht","visitorSessionID":"p6734osqq11bh3ev7j0c2ghrht","visitorType":"new customer","visitorLifetimeValue":0};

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
