	var updateData = {"visitorLoginState":"No","visitorId":"lnq9707nh76t63l9dn14m1a76a","visitorSessionID":"lnq9707nh76t63l9dn14m1a76a","visitorType":"new customer","visitorLifetimeValue":0};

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
