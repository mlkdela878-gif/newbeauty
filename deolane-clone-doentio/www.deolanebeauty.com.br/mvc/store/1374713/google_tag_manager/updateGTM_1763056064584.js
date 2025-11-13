	var updateData = {"visitorLoginState":"No","visitorId":"8dq0hgafn0meugdjv6gj8hkdmg","visitorSessionID":"8dq0hgafn0meugdjv6gj8hkdmg","visitorType":"new customer","visitorLifetimeValue":0};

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
