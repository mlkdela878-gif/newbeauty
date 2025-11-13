	var updateData = {"visitorLoginState":"No","visitorId":"n63fd1ppf766gh6m8lhcbnvvba","visitorSessionID":"n63fd1ppf766gh6m8lhcbnvvba","visitorType":"new customer","visitorLifetimeValue":0};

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
