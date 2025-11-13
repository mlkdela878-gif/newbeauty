	var updateData = {"visitorLoginState":"No","visitorId":"96svdqrkvl0ppb83b0mvi6drn3","visitorSessionID":"96svdqrkvl0ppb83b0mvi6drn3","visitorType":"new customer","visitorLifetimeValue":0};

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
