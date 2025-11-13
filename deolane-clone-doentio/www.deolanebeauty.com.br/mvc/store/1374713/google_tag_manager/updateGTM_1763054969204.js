	var updateData = {"visitorLoginState":"No","visitorId":"kila86n9orsfai4i40otdem0cu","visitorSessionID":"kila86n9orsfai4i40otdem0cu","visitorType":"new customer","visitorLifetimeValue":0};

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
