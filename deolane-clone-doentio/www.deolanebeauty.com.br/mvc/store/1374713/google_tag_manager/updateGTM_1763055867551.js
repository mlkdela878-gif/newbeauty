	var updateData = {"visitorLoginState":"No","visitorId":"fdj527l2j8er1t29j1se0vgkc3","visitorSessionID":"fdj527l2j8er1t29j1se0vgkc3","visitorType":"new customer","visitorLifetimeValue":0};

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
