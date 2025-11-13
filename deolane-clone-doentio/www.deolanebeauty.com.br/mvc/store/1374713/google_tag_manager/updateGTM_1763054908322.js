	var updateData = {"visitorLoginState":"No","visitorId":"ttlta39trrlctbuquv1nju1oq1","visitorSessionID":"ttlta39trrlctbuquv1nju1oq1","visitorType":"new customer","visitorLifetimeValue":0};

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
