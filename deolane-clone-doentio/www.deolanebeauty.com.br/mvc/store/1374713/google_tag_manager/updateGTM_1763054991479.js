	var updateData = {"visitorLoginState":"No","visitorId":"9cqmk4grkdtnkp9dcf7oko20jj","visitorSessionID":"9cqmk4grkdtnkp9dcf7oko20jj","visitorType":"new customer","visitorLifetimeValue":0};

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
