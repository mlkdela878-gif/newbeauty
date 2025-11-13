	var updateData = {"visitorLoginState":"No","visitorId":"ab5cs80cao191hd2beef2f5j9t","visitorSessionID":"ab5cs80cao191hd2beef2f5j9t","visitorType":"new customer","visitorLifetimeValue":0};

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
