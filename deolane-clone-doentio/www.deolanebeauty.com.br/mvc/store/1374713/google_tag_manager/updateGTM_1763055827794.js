	var updateData = {"visitorLoginState":"No","visitorId":"ildrt54oruii83uqn94ksmul0n","visitorSessionID":"ildrt54oruii83uqn94ksmul0n","visitorType":"new customer","visitorLifetimeValue":0};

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
