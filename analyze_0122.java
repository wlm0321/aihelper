package com.ecominfo.groovy.rsj2010.user;

import cn.hutool.core.util.ObjectUtil;
import com.baomidou.mybatisplus.core.toolkit.IdWorker;
import com.ecominfo.meta.common.FieldTypeEnum;
import com.ecominfo.meta.common.FrontTypeEnum;
import com.ecominfo.meta.dto.UserInfo;
import com.ecominfo.meta.dto.biz.BizDictDataDTO;
import com.ecominfo.meta.dto.biz.BizDictTypeDTO;
import com.ecominfo.meta.dto.meta.FieldCustomerDTO;
import com.ecominfo.meta.dto.meta.FormCustomerDTO;
import com.ecominfo.meta.dto.meta.FrontCustomerDTO;
import com.ecominfo.meta.dto.meta.MetaComplexDTO;
import com.ecominfo.meta.service.biz.BizDictDataService;
import com.ecominfo.meta.service.record.BizRecordService;
import com.ecominfo.meta.service.record.DataComplexOperateService;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

/**
 * 人员综合查询：养老账户
 *
 * @author 超级管理员
 */
public class DataComplexOperateServiceImplUserRetirementAccount implements DataComplexOperateService {
    BizRecordService bizRecordService;
    BizDictDataService bizDictDataService;

    public DataComplexOperateServiceImplUserRetirementAccount(BizRecordService bizRecordService, BizDictDataService bizDictDataService) {
        this.bizRecordService = bizRecordService;
        this.bizDictDataService = bizDictDataService;
    }

    private Map<String, String> getDict(String dictTypes, String dataSource) {
        List<BizDictDataDTO> bizDictDataDTOS = bizDictDataService.listDictByType(dictTypes, dataSource);
        Map<String, String> keyMap = new HashMap<>();
        for (BizDictDataDTO dto : bizDictDataDTOS) {
            keyMap.put(dto.getValue(), dto.getLabel());
        }
        return keyMap;
    }

    @Override
    public FrontCustomerDTO getCustomerInfo(MetaComplexDTO metaInfo) {
        String dataSourceStr = "collection_26";

        FrontCustomerDTO frontInfo = new FrontCustomerDTO();
        frontInfo.setCode("UserBasicInfo");
        frontInfo.setFrontType(FrontTypeEnum.COMPLEX.type);
        frontInfo.setName("养老账户");

        List<FieldCustomerDTO> queryList = new ArrayList<>();
        List<FormCustomerDTO> formList = new ArrayList<>();
        frontInfo.setQueryList(queryList);
        frontInfo.setFormList(formList);

        //查询字段
        FieldCustomerDTO query = new FieldCustomerDTO();
        queryList.add(query);
        query.setFieldType(FieldTypeEnum.ENUM.type);
        query.setFieldName("aae140");
        query.setName("险种");
        query.setRefObject("AAE140");
        query.setId(IdWorker.getId());

        // 养老账户-列表
        FormCustomerDTO form2 = new FormCustomerDTO();
        formList.add(form2);
        form2.setCode("rsj2010User::tb::ic02");
        form2.setName("养老保险在职职工个人年度帐户");
        form2.setId(IdWorker.getId());
        form2.setFrontType(FrontTypeEnum.LIST.type);
        List<FieldCustomerDTO> fieldList2 = new ArrayList<>();
        form2.setFieldList(fieldList2);

        // 养老账户-列表
        FormCustomerDTO form3 = new FormCustomerDTO();
        formList.add(form3);
        form3.setCode("rsj2010User::tb::ica5");
        form3.setName("98年前缴费信息表");
        form3.setId(IdWorker.getId());
        form3.setFrontType(FrontTypeEnum.LIST.type);
        List<FieldCustomerDTO> fieldList3 = new ArrayList<>();
        form3.setFieldList(fieldList3);

        //字典列表
        Set<String> dictTypes = new HashSet<>();
        dictTypes.add("AAE140");
        Map<BizDictTypeDTO, List<BizDictDataDTO>> bizDictDataDTOS = bizDictDataService.listDictByType(dictTypes, dataSourceStr);
        frontInfo.setDictMap(bizDictDataDTOS);

        return frontInfo;
    }

    @Override
    public Map<String, Object> execute(UserInfo userInfo, MetaComplexDTO queryInfo, Map<String, Object> params) {
        LinkedHashMap<String, Object> result = new LinkedHashMap<>();
        /* 自定义查询起始 */
        // 这里可以添加自定义的查询逻辑

        // 数据模型：
        String tableCodeIc02 = "rsj2010User::tb::ic02";
        String tableCodeIca5 = "rsj2010User::tb::ica5";


        // 获取查询条件
        String aac001 = (String) params.get("aac001");
        String aae140 = (String) params.get("aae140");


        Boolean isMock = (Boolean) params.get("isMock");
        if (Boolean.TRUE.equals(isMock)) {
            aac001 = "791019";
            aae140 = "10";
        }

        String sqlStringIc021 = "select t.aaz117,t.aaa119,t.aae001,t.eac040,t.aae253+t.aae256+t.aae254+t.aae257 as lastYearMoney," +
                "t.aae254+t.aae257 as lastYearPersonMoney,t.aae259+t.aae260 as lastYearAccrual," +
                "t.aae260 as lastYearPersonAccrual,t.aic080+t.eac012 as payBase," +
                "t.aic079+t.eac013+t.eac020 as payMonths,t.eac058," +
                "t.aae262+t.aae264+t.eac033+t.eac017+t.eac021+t.eac022 as thisYearMoney," +
                "t.aae264+t.eac017+t.eac022 as thisYearPersonMoney,t.aae263+t.aae265+t.eac034+t.eac018+t.eac023+t.eac024 as thisYearAccrual," +
                "t.aae265+t.eac018+t.eac024 as thisYearPersonAccrual,t.eac027+t.eac029+t.eac028+t.eac030 as laterYearMoney,t.eac028+t.eac030 as laterYearPersonMoney," +
                "t.eia001 as eia001,t.eac038 as eac038,t.eic209,t.eic208 from Ic02 t where t.aac001= #{aac001} and t.aaz159 in (select b.aaz159 from ac02 b where b.aac001= #{aac001} and b.aae140 like '1%' ) order by t.aaa119 asc,t.aae001 desc";
        String sqlStringIc022 = "select t.aaz117,t.aaa119,t.aae001,t.eac040,t.aae253+t.aae256+t.aae254+t.aae257 as lastYearMoney," +
                "t.aae254+t.aae257 as lastYearPersonMoney,t.aae259+t.aae260 as lastYearAccrual,t.aae260 as lastYearPersonAccrual," +
                "t.aic080+t.eac012 as payBase,t.aic079+t.eac013+t.eac020 as payMonths,t.eac058," +
                "t.aae262+t.aae264+t.eac033+t.eac017+t.eac021+t.eac022 as thisYearMoney," +
                "t.aae264+t.eac017+t.eac022 as thisYearPersonMoney,t.aae263+t.aae265+t.eac034+t.eac018+t.eac023+t.eac024 as thisYearAccrual," +
                "t.aae265+t.eac018+t.eac024 as thisYearPersonAccrual,t.eac027+t.eac029+t.eac028+t.eac030 as laterYearMoney,t.eac028+t.eac030 as laterYearPersonMoney," +
                "t.eia001 as eia001,t.eac038 as eac038,t.eic209,t.eic208 " +
                "from Ic02 t where t.aac001= #{aac001} and t.aaz159 in (select b.aaz159 from ac02 b where b.aac001= #{aac001} and b.aae140=#{aae140} ) order by t.aaa119 asc,t.aae001 desc";
        List<Map<String, Object>> mapListIc02 = new ArrayList<>();
        if (ObjectUtil.isEmpty(aae140)) {
            Map<String, Object> paramMap = new HashMap<>();
            paramMap.put("aac001", aac001);
            mapListIc02 = bizRecordService.executeSqlConvert(tableCodeIc02, sqlStringIc021, paramMap);
        } else {
            Map<String, Object> paramMap = new HashMap<>();
            paramMap.put("aac001", aac001);
            paramMap.put("aae140", aae140);
            mapListIc02 = bizRecordService.executeSqlConvert(tableCodeIc02, sqlStringIc022, paramMap);
        }

        String dataSourceStr = "collection_26";
        Map<String, String> dictMapAaa119 = this.getDict("AAA119", dataSourceStr);
        Map<String, List<Map<String, Object>>> tempMapListMapIc02 = mapListIc02.stream()
                .map(item -> {
                    if (dictMapAaa119.containsKey(item.get("aaa119"))) {
                        item.put("aaa119", dictMapAaa119.get(item.get("aaa119")));
                    }
                    return item;
                }).collect(Collectors.groupingBy(item -> item.get("aae001").toString()));
        List<Map<String, Object>> resultMapListIc02 = new ArrayList<>();

        for (String key : tempMapListMapIc02.keySet()) {
            Map<String, Object> tempMap = new HashMap<>();
            tempMap.put("year", key);

            BigDecimal lastYearMoneySum = new BigDecimal("0.0");
            BigDecimal lastYearAccrualSum = new BigDecimal("0.0");
            BigDecimal payBaseSum = new BigDecimal("0.0");
            BigDecimal payMonthsSum = new BigDecimal("0.0");
            BigDecimal thisYearMoneySum = new BigDecimal("0.0");
            BigDecimal thisYearAccrualSum = new BigDecimal("0.0");
            BigDecimal laterYearMoneySum = new BigDecimal("0.0");
            List<Map<String, Object>> tempMapListIc02 = tempMapListMapIc02.get(key);
            for (Map<String, Object> tempMapIc02 : tempMapListIc02) {
                lastYearMoneySum = lastYearMoneySum.add(ObjectUtil.isEmpty(tempMapIc02.get("lastYearMoney")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("lastYearMoney").toString()));
                lastYearAccrualSum = lastYearAccrualSum.add(ObjectUtil.isEmpty(tempMapIc02.get("lastYearAccrual")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("lastYearAccrual").toString()));
                payBaseSum = payBaseSum.add(ObjectUtil.isEmpty(tempMapIc02.get("payBase")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("payBase").toString()));
                payMonthsSum = payMonthsSum.add(ObjectUtil.isEmpty(tempMapIc02.get("payMonths")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("payMonths").toString()));
                thisYearMoneySum = thisYearMoneySum.add(ObjectUtil.isEmpty(tempMapIc02.get("thisYearMoney")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("thisYearMoney").toString()));
                thisYearAccrualSum = thisYearAccrualSum.add(ObjectUtil.isEmpty(tempMapIc02.get("thisYearAccrual")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("thisYearAccrual").toString()));
                laterYearMoneySum = laterYearMoneySum.add(ObjectUtil.isEmpty(tempMapIc02.get("laterYearMoney")) ? new BigDecimal("0.0") : new BigDecimal(tempMapIc02.get("laterYearMoney").toString()));
            }
            Map<String, Object> tempMapIc02 = new HashMap<>();
            tempMapIc02.put("lastYearMoney", lastYearMoneySum);
            tempMapIc02.put("lastYearAccrual", lastYearAccrualSum);
            tempMapIc02.put("payBase", payBaseSum);
            tempMapIc02.put("payMonths", payMonthsSum);
            tempMapIc02.put("thisYearMoney", thisYearMoneySum);
            tempMapIc02.put("thisYearAccrual", thisYearAccrualSum);
            tempMapIc02.put("laterYearMoney", laterYearMoneySum);

            tempMapListIc02.add(tempMapIc02);


            tempMap.put("data", tempMapListIc02);
            resultMapListIc02.add(tempMap);
        }
        result.put(tableCodeIc02, resultMapListIc02);


        String sqlStrIca5 = "select a.*,b.aab001,c.aab004 " +
                "from Ica5 a,ab01 b,ae10 c where a.aaz001=b.aaz001 " +
                "and b.aaz001=c.aaz001 and a.aac001=#{aac001}";
        Map<String, Object> paramMapIca5 = new HashMap<>();
        paramMapIca5.put("aac001", aac001);
        paramMapIca5.put("aae140", aae140);
        if (ObjectUtil.isNotEmpty(aae140)){
            sqlStrIca5 += " and a.aae140 = #{aae140}";
        }
        List<Map<String, Object>> mapListIca5 = bizRecordService.executeSqlConvert(tableCodeIca5, sqlStrIca5, paramMapIca5);
        mapListIca5 = mapListIca5.stream()
                .filter(item -> ObjectUtil.isNotEmpty(item.get("aae001"))
                        && Integer.valueOf(item.get("aae001").toString()) < 1998)
                .collect(Collectors.toList());
        result.put(tableCodeIca5, mapListIca5);


        /* 自定义查询结束 */
        return result; // 示例返回值
    }
}
