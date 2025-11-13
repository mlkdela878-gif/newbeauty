	var updateData = {"visitorLoginState":"No","visitorId":"2rs1hurblirfba0g18k27rnvsq","visitorSessionID":"2rs1hurblirfba0g18k27rnvsq","visitorType":"new customer","visitorLifetimeValue":0};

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
