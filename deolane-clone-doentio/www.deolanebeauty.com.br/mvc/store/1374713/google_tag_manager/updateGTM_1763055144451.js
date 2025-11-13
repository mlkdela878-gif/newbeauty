	var updateData = {"visitorLoginState":"No","visitorId":"p6m0678gugbroafdjiu38fjub7","visitorSessionID":"p6m0678gugbroafdjiu38fjub7","visitorType":"new customer","visitorLifetimeValue":0};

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
