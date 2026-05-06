{
"type": "elCard",
"props": {
"shadow": "never"
},
"style": {
"width": "100%"
},
"children": [{
"type": "fcRow",
"children": [ {
"type": "col",
"props": {
"span": 18
},
"children": [

#*查询表单*#
#set($commaFlag = 0)
#foreach($fd in $tableInfo.fields)
#if($fd.queryType > 0 and $fd.showType >0)
#if($commaFlag >0 ),#end
#set($commaFlag = 1)

{

"field": "${fd.fieldName}",
"title": "${fd.name}：",
"_fc_id": "id_${fd.id}",
"name": "ref_${fd.id}",
"col": {
"span": 8
},
"style": {
"marginBottom": "0px",
"paddingBottom": "0px"
},

#if($fd.fieldType == "ENUM" || $fd.fieldType == "MULTI_ENUM" || $fd.fieldType == "TAG" )
"type": "select",
"effect": {
"fetch": {
"to": "options",
"key": "${fd.refObject}",
"_uni": 1
}
},
"_fc_drag_tag": "select",
"props": {
"_optionType": 1
},

#elseif($fd.fieldType == "DATE" || $fd.fieldType == "DATE_TIME")

"type": "datePicker",
"props": {
"type": "monthrange",
"editable": true,
"placeholder": "选择${fd.name}",
"startPlaceholder": "开始",
"endPlaceholder": "结束",
"format": "${fd.fieldRegex}"
},
"_fc_drag_tag": "datePicker",

#else

"type": "input",
"_fc_drag_tag": "input",
"props": {
"clearable": true,
"placeholder": "请输入${fd.name}"
},
#if($fd.fieldRegex)
"validate": [{
"mode": "pattern",
"trigger": "blur",
"adapter": true,
"pattern": "${fd.fieldRegex}",
"message": "请输入正确的${fd.name}"
}],
#end

#end


"display": true,
"hidden": false
}

#end
#end
],
"_fc_drag_tag": "col",
"_fc_id": "id_Fpdgmgt3mzbnamc",
"name": "ref_F7mkmgt3mzbnanc",
"style": {
"display": "flex",
"flexWrap": "wrap"
},
"$css": "::root .el-form-item {\n margin-bottom: 0!important;\n \n}",
"display": true,
"hidden": false
},
{
"type": "col",
"props": {
"span": 6
},
"children": [{
"type": "elButton",
"props": {
"round": true,
"size": "default",
"type": "primary",
"loading": false
},
"children": [
"搜索"
],
"_fc_id": "id_Fzvdmgu8un7xbgc",
"name": "searchBtn",
"$easySlots": {
"icon": {
"type": "icon",
"value": "icon-search"
}
},
"_fc_drag_tag": "elButton",
"$behavior": {
"click": [{
"method": "callback",
"ignoreError": false,
"stopPropagation": "",
"expression": "",
"config": {
"callback": "[[FORM-CREATE-PREFIX-function ($inject){\nlet name = $inject.api.findType('dataTable')?.name\nname &&
$inject.api.el(name).initPage()\nlet searchBtn = $inject.api.getRule('searchBtn')\nsearchBtn.props.loading =
true\n}-FORM-CREATE-SUFFIX]]"
}
}]
},
"display": true,
"hidden": false
},
{
"type": "elButton",
"props": {
"round": true
},
"children": [
"重置"
],
"_fc_id": "id_Fl4wmgu97hw7anc",
"name": "ref_Flg9mgu97hw7aoc",
"$easySlots": {
"icon": {
"type": "icon",
"value": "icon-refresh2"
}
},
"_fc_drag_tag": "elButton",
"display": true,
"hidden": false,
"on": {
"click": "$GLOBAL:resetEvent"
}
}
],
"_fc_id": "id_Ftd4mj131wgmeoc",
"name": "ref_Fqt6mj131wgmepc",
"_fc_drag_tag": "col",
"style": {
"paddingLeft": "10px",
"display": "flex",
"flexDirection": "row",
"alignItems": "center"
},
"display": true,
"hidden": false
}
],
"_fc_drag_tag": "fcRow",
"_fc_id": "id_Fslvmgt3mzbnauc",
"name": "ref_Fcx4mgt3mzbnavc",
"style": {
"display": "flex",
"justifyContent": "flex-start",
"alignItems": "center"
},
"display": true,
"hidden": false
}],
"_fc_id": "id_Fkuhmgu8trwiahc",
"name": "ref_Ffy0mgu8trwiaic",
"_fc_drag_tag": "elCard",
"display": true,
"hidden": false
}