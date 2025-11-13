	var updateData = {"visitorLoginState":"No","visitorId":"a1q5tdnuh1cjo2lnrsncu9f1n1","visitorSessionID":"a1q5tdnuh1cjo2lnrsncu9f1n1","visitorType":"new customer","visitorLifetimeValue":0};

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
