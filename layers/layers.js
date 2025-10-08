var wms_layers = [];


        var lyr_googleearth_0 = new ol.layer.Tile({
            'title': 'google earth',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'Http://mt0.google.com/vt/lyrs=s&hl=en8x={x}8y=8z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_ADMINISTRASIDESA_AR_25K_2 = new ol.format.GeoJSON();
var features_ADMINISTRASIDESA_AR_25K_2 = format_ADMINISTRASIDESA_AR_25K_2.readFeatures(json_ADMINISTRASIDESA_AR_25K_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIDESA_AR_25K_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIDESA_AR_25K_2.addFeatures(features_ADMINISTRASIDESA_AR_25K_2);
var lyr_ADMINISTRASIDESA_AR_25K_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIDESA_AR_25K_2, 
                style: style_ADMINISTRASIDESA_AR_25K_2,
                popuplayertitle: 'ADMINISTRASIDESA_AR_25K',
                interactive: true,
    title: 'ADMINISTRASIDESA_AR_25K<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_0.png" /> BLIMBING<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_1.png" /> DAU<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_2.png" /> KARANGPLOSO<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_3.png" /> KEDUNGKANDANG<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_4.png" /> KLOJEN<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_5.png" /> LOWOKWARU<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_6.png" /> PAKIS<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_7.png" /> PAKISHAJI<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_8.png" /> SINGOSARI<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_9.png" /> SUKUN<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_10.png" /> TAJINAN<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_11.png" /> TUMPANG<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_2_12.png" /> WAGIR<br />' });
var format_Laundry_QGIS_3 = new ol.format.GeoJSON();
var features_Laundry_QGIS_3 = format_Laundry_QGIS_3.readFeatures(json_Laundry_QGIS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Laundry_QGIS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Laundry_QGIS_3.addFeatures(features_Laundry_QGIS_3);
var lyr_Laundry_QGIS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Laundry_QGIS_3, 
                style: style_Laundry_QGIS_3,
                popuplayertitle: 'Laundry_QGIS',
                interactive: true,
                title: '<img src="styles/legend/Laundry_QGIS_3.png" /> Laundry_QGIS'
            });

lyr_googleearth_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_ADMINISTRASIDESA_AR_25K_2.setVisible(true);lyr_Laundry_QGIS_3.setVisible(true);
var layersList = [lyr_googleearth_0,lyr_GoogleSatellite_1,lyr_ADMINISTRASIDESA_AR_25K_2,lyr_Laundry_QGIS_3];
lyr_ADMINISTRASIDESA_AR_25K_2.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Laundry_QGIS_3.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'Name': 'Name', });
lyr_ADMINISTRASIDESA_AR_25K_2.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Laundry_QGIS_3.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'Name': 'TextEdit', });
lyr_ADMINISTRASIDESA_AR_25K_2.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Laundry_QGIS_3.set('fieldLabels', {'X': 'no label', 'Y': 'no label', 'Name': 'no label', });
lyr_Laundry_QGIS_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});