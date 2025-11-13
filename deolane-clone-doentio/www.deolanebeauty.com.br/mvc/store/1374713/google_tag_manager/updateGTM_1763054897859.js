	var updateData = {"visitorLoginState":"No","visitorId":"8ua2q02070nf6t0td0bo0s12lq","visitorSessionID":"8ua2q02070nf6t0td0bo0s12lq","visitorType":"new customer","visitorLifetimeValue":0};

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
