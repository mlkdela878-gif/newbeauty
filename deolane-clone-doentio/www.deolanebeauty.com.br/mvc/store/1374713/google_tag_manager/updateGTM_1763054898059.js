	var updateData = {"visitorLoginState":"No","visitorId":"91np9sakgnle1p52udcr0pm3sq","visitorSessionID":"91np9sakgnle1p52udcr0pm3sq","visitorType":"new customer","visitorLifetimeValue":0};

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
