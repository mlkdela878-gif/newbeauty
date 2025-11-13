	var updateData = {"visitorLoginState":"No","visitorId":"r54gdn30cn48c14qckl3q513ck","visitorSessionID":"r54gdn30cn48c14qckl3q513ck","visitorType":"new customer","visitorLifetimeValue":0};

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
