	var updateData = {"visitorLoginState":"No","visitorId":"leokv3vk4ose7kq26p35a22pk1","visitorSessionID":"leokv3vk4ose7kq26p35a22pk1","visitorType":"new customer","visitorLifetimeValue":0};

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
