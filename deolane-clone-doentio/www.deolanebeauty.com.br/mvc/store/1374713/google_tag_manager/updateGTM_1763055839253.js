	var updateData = {"visitorLoginState":"No","visitorId":"h8givh7hn57vhs0n62o5c6pt4q","visitorSessionID":"h8givh7hn57vhs0n62o5c6pt4q","visitorType":"new customer","visitorLifetimeValue":0};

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
