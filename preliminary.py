# -*- coding: utf-8 -*-
import math

pi = 3.1415926
# :.2f 的意思是：保留 2 位小数 (Float)
print(f"圆周率保留两位：{pi:.3f}")
p2 = 10 / 3
print(f"{type(pi) = },{p2 = :.2f}")

# eval() 的用法
# ---------------------------------------------------------


# 场景 2: 动态获取变量
# 假设我们有两个变量 x 和 y
x = 10
y = [20]
y.insert(1, 15)
y.pop()
print(y)
var_name = "x"  # 这是一个字符串，不是变量
print(f"变量 {var_name} 的值是: {eval(var_name)}")

# ⚠️ 警告：
# 永远不要对不可信的用户输入使用 eval()
# 比如如果黑客输入 "__import__('os').system('rm -rf /')"，电脑就完了
# 在正式开发中，能不用 eval 尽量不用。


data = list[int]([1, 5, 11, 9])
print(data)

note = {
    "id": "009",
    "home": "斯拉维亚",
    "odds": 1.27,
    "confidence": 9.4,
    "note": "主帅解雇+锋线荒",
}

print("\n--- 你的问题分析 ---")
# 原句：
if "解雇" in note.get("note", ""):
    print("1. 找到了 '解雇'！(正常运行)")

# 模拟你说的报错情况：把 "解雇" 改成 x (没有引号)
# 之前的代码里定义了 x = 10 (是一个整数)
print(f"当前 x 的值是: {x} (类型: {type(x)})")
print(f"当前 note 的内容是: '{note.get('note', '')}' (类型: str)")

try:
    if str(x) in note.get("note", ""):
        print("2. 找到了 x")
    else:
        print("2. 没找到 x (正常)")
except TypeError as e:
    print(f"3. 报错了！原因: {e}")

# ---------------------------------------------------------
# 下面是你刚才粘贴的 JSON/Velocity 模板代码
# 因为它不是 Python 代码，所以会报错
# 我把它放在一个字符串变量里，这样就不会报错了
# ---------------------------------------------------------

frontend_template = """
[{
    "type": "elCard",
    "props": {
      "shadow": "never"
    },
    "style": {
      "width": "100%"
    },
    "children": [{
      "type": "fcRow",
      "children": [
    #*查询表单*#
    #foreach($queryField in $complexParams.queryList)
        {
          "type": "col",
          "props": {
            "span": 6
          },
          "_fc_drag_tag": "col",
          "_fc_template": "col4",
          "children": [  
            #if($queryField.fieldType == "ENUM" || $queryField.fieldType == "MULTI_ENUM" || $queryField.fieldType == "TAG" )
              {
                "field": "${queryField.fieldName}",
                "title": "${queryField.name}",
                "type": "select",
                "effect": {
                  "fetch": {
                    "to": "options",
                    "key": "${queryField.refObject}",
                    "_uni": 1
                  }
                },
                "props": {
                  "_optionType": 1
                },
                "$required": false,
                "_fc_id": "id_qry_${queryField.id}",
                "name": "ref_qry_${queryField.id}",
                "display": true,
                "hidden": false,
                "_fc_drag_tag": "select"
              },
            #elseif($fd.fieldType == "DATE" || $fd.fieldType == "DATE_TIME"),
              {
                "field": "${queryField.fieldName}",
                "title": "${queryField.name}",
                "type": "datePicker",
                "props": {
                  "type": "monthrange",
                  "editable": true,
                  "placeholder": "选择${queryField.name}",
                  "startPlaceholder": "开始",
                  "endPlaceholder": "结束",
                  "format": "${queryField.fieldRegex}"
                },
                "_fc_id": "id_qry_${queryField.id}",
                "name": "ref_qry_${queryField.id}",
                "_fc_drag_tag": "datePicker",
                "display": true,
                "hidden": false
              },

            #else
              {
                "field": "${queryField.fieldName}",
                "title": "${queryField.name}",
                "type": "input",
                "props": {
                  "clearable": true,
                  "placeholder": "${queryField.name}"
                },
                "_fc_id": "id_qry_${queryField.id}",
                "name": "ref_qry_${queryField.id}",
                "_fc_drag_tag": "input",
                "display": true,
                "hidden": false
              }
            #end

          ],
          "_fc_id": "id_Fpdgmgt3mzbnamc",
          "name": "ref_F7mkmgt3mzbnanc",
          "display": true,
          "hidden": false
        },
       {
          "type": "col",
          "props": {
            "span": 16
          },
          "children": [
            {
              "type": "elButton",
              "props": {
                "round": true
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
              "display": true,
              "hidden": false,
                "$behavior": {
                  "click": [
                    {
                      "method": "fetch",
                      "ignoreError": false,
                      "stopPropagation": "",
                      "expression": "",
                      "config": {
                        "fetch": {
                         "parse": "[[FORM-CREATE-PREFIX-function (res, rule, api){\nreturn res\n}-FORM-CREATE-SUFFIX]]",
                        "beforeFetch": "[[FORM-CREATE-PREFIX-function (config, data){\nlet postData = {\n   ...config.query\n}\n  #foreach($tableInfo in $complexParams.formList)  #if($tableInfo.frontType == "table" ) let ref_tablePage= data.api.getRenderRule ('ref_${tableInfo.table.code}')\n // get-query post-data\nref_tablePage.props.fetch.query = postData\ndata.api.el ('ref_${tableInfo.table.code}').initPage()\n  #end #end   }-FORM-CREATE-SUFFIX]]",
                          "to": "options",
                          "action": "{{$var.apiDomain}}${complexParams.requestMap.query.url}",
                          "method": "GET",
                          "dataType": "json",
                          "query": {
                          #set($commaFlag = 0)
                          #foreach($queryField in $complexParams.queryList)
                          #if($commaFlag >0 ),#end
                          #set($commaFlag = 1)
                                "${queryField.fieldName}": "{{$topForm.${queryField.fieldName}}}"
                          #end
                          },
                          "data": {}
                        },
                        "append": false,
                        "response": "res"
                      }
                    },
                    {
                      "method": "callback",
                      "ignoreError": false,
                      "stopPropagation": "",
                      "expression": "",
                      "config": {
                        "callback": "[[FORM-CREATE-PREFIX-function ($inject){\nlet res = $inject.api.getData('res')\nconsole.log(res,'res')\nif(!res) return\n try{\n  if (res?.code !== 0) {\n  $inject.api.message ( {'type': 'error','message': res.msg} ) \n return false\n} else {\n  $inject.api.message ( {\n    'type': 'success',\n    'message': '查询成功'\n  } )\n  // 一维表单赋值\n   #foreach($tableInfo in $complexParams.formList) #if($tableInfo.frontType == "form" || $tableInfo.frontType == "detail")  if(res['data']['${tableInfo.table.code}']){ Object.keys(res['data']['${tableInfo.table.code}']).forEach((key) => {  $inject.api.setValue ({ [`${tableInfo.table.code}_${key}`]: res['data']['${tableInfo.table.code}'][key]  })})  }   \n #elseif($tableInfo.frontType == "list" ) $inject.api.getRule ('ref_${tableInfo.table.code}').props.data= res['data']['${tableInfo.table.code}'] \n #end #end  return true\n}\n}catch(e){\n  return false\n}\n}-FORM-CREATE-SUFFIX]]"
                      }
                    }
                  ]
                }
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
            },
            {
              "type": "elButton",
              "props": {
                "type": "success",
                "size": "default",
                "round": true
              },
              "children": [
                "打印"
              ],
              "_fc_id": "id_F8pgmgzxnx9gayc",
              "name": "ref_Fkutmgzxnx9gazc",
              "$easySlots": {
                "icon": {
                  "type": "icon",
                  "value": "icon-print"
                }
              },
              "_fc_drag_tag": "elButton",
              "style": {
                "color": "#67c23a",
                "backgroundColor": "#F0F9EB"
              },
              "display": true,
              "hidden": false,
              "on": {
                "click": "$GLOBAL:printEvent"
              }
            }
          ],
          "_fc_id": "id_F3b2mgu8u27ibec",
          "name": "ref_Fqzymgu8u27ibfc",
          "_fc_drag_tag": "col",
          "display": true,
          "hidden": false
        }
      ],
      "_fc_drag_tag": "fcRow",
      "_fc_template": "col4",
      "_fc_id": "id_Fslvmgt3mzbnauc",
      "name": "ref_Fcx4mgt3mzbnavc",
      "display": true,
      "hidden": false
    }],
    "_fc_id": "id_Fkuhmgu8trwiahc",
    "name": "ref_Ffy0mgu8trwiaic",
    "_fc_drag_tag": "elCard",
    "display": true,
    "hidden": false
  }]
"""
