	var updateData = {"visitorLoginState":"No","visitorId":"in8as0s1ki19ief0e6silre4v3","visitorSessionID":"in8as0s1ki19ief0e6silre4v3","visitorType":"new customer","visitorLifetimeValue":0};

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
