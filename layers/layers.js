var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Mapa_de_alturas_1 = new ol.format.GeoJSON();
var features_Mapa_de_alturas_1 = format_Mapa_de_alturas_1.readFeatures(json_Mapa_de_alturas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapa_de_alturas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapa_de_alturas_1.addFeatures(features_Mapa_de_alturas_1);
var lyr_Mapa_de_alturas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapa_de_alturas_1, 
                style: style_Mapa_de_alturas_1,
                popuplayertitle: 'Mapa_ de_ alturas',
                interactive: true,
    title: 'Mapa_ de_ alturas<br />\
    <img src="styles/legend/Mapa_de_alturas_1_0.png" /> 3.5 - 9<br />\
    <img src="styles/legend/Mapa_de_alturas_1_1.png" /> 9 - 13<br />\
    <img src="styles/legend/Mapa_de_alturas_1_2.png" /> 13 - 15<br />\
    <img src="styles/legend/Mapa_de_alturas_1_3.png" /> 15 - 18<br />\
    <img src="styles/legend/Mapa_de_alturas_1_4.png" /> 18 - 30.7<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_Mapa_de_alturas_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_Mapa_de_alturas_1];
lyr_Mapa_de_alturas_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_Mapa_de_alturas_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_Mapa_de_alturas_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Mapa_de_alturas_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});