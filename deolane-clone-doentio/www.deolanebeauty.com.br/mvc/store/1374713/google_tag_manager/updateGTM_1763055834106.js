	var updateData = {"visitorLoginState":"No","visitorId":"5scgilb0o2bsclmgj7vie0skch","visitorSessionID":"5scgilb0o2bsclmgj7vie0skch","visitorType":"new customer","visitorLifetimeValue":0};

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
