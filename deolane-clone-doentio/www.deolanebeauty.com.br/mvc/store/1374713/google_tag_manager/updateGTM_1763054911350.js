	var updateData = {"visitorLoginState":"No","visitorId":"h4ek7ov5ks9h96cg1rdli8dmpe","visitorSessionID":"h4ek7ov5ks9h96cg1rdli8dmpe","visitorType":"new customer","visitorLifetimeValue":0};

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
