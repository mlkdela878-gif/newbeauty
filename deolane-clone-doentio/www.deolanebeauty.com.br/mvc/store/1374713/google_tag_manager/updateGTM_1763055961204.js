	var updateData = {"visitorLoginState":"No","visitorId":"tdjden743gqb2hklu1sgkr1t92","visitorSessionID":"tdjden743gqb2hklu1sgkr1t92","visitorType":"new customer","visitorLifetimeValue":0};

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
