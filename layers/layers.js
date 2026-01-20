var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_desasosajuluu_1 = new ol.format.GeoJSON();
var features_desasosajuluu_1 = format_desasosajuluu_1.readFeatures(json_desasosajuluu_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desasosajuluu_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desasosajuluu_1.addFeatures(features_desasosajuluu_1);
var lyr_desasosajuluu_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desasosajuluu_1, 
                style: style_desasosajuluu_1,
                popuplayertitle: 'desa sosa juluu',
                interactive: true,
                title: '<img src="styles/legend/desasosajuluu_1.png" /> desa sosa juluu'
            });
var format_jalan_2 = new ol.format.GeoJSON();
var features_jalan_2 = format_jalan_2.readFeatures(json_jalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_2.addFeatures(features_jalan_2);
var lyr_jalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_2, 
                style: style_jalan_2,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_2.png" /> jalan'
            });
var format_bangunansiginduang2_3 = new ol.format.GeoJSON();
var features_bangunansiginduang2_3 = format_bangunansiginduang2_3.readFeatures(json_bangunansiginduang2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunansiginduang2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunansiginduang2_3.addFeatures(features_bangunansiginduang2_3);
var lyr_bangunansiginduang2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunansiginduang2_3, 
                style: style_bangunansiginduang2_3,
                popuplayertitle: 'bangunan siginduang 2',
                interactive: true,
                title: '<img src="styles/legend/bangunansiginduang2_3.png" /> bangunan siginduang 2'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_desasosajuluu_1.setVisible(true);lyr_jalan_2.setVisible(true);lyr_bangunansiginduang2_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_desasosajuluu_1,lyr_jalan_2,lyr_bangunansiginduang2_3];
lyr_desasosajuluu_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalan_2.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_bangunansiginduang2_3.set('fieldAliases', {'id': 'id', 'bangunan': 'bangunan', 'foto': 'foto', });
lyr_desasosajuluu_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalan_2.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_bangunansiginduang2_3.set('fieldImages', {'id': 'TextEdit', 'bangunan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_desasosajuluu_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalan_2.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_bangunansiginduang2_3.set('fieldLabels', {'id': 'no label', 'bangunan': 'no label', 'foto': 'no label', });
lyr_bangunansiginduang2_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});