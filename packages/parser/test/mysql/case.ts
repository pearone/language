// add JAR viewfs://58-cluster/home/hdp_58dp/udf/NotBlankUDF.jar;
// create temporary function not_blank as 'net.guohaitao.udf.NotBlankUDF';

// with
// t_marking as
// (
//     select
//         dt,
//         ,productorid
//         ,devid
//         ,concat(pagetype, '_', actiontype) as pages
//         ,lower(get_json_object(datapool, '$.style')) as style
//         ,get_json_object(datapool, '$.buttonLabel') as button_label
//         ,coalesce(case when concat(pagetype, '_', actiontype) in ('CouponPage_Show', 'CouponPage_Click', 'CouponPageTimeOver_Close') then get_json_object(datapool, '$.pageSource') end, '0') as pageSource
//         ,get_json_object(datapool, '$.source') as source
//         ,get_json_object(datapool, '$.ruleId') as rule_id
//     from hdp_xueche_defaultdb.jxedt_lego_marking_info
//     where
//         dt = '${#date(0,0,-1):yyyyMMdd#}'
//         --between '20240724' and '${#date(0,0,-1):yyyyMMdd#}'
//         and productorid in ('1', '3')
//         and
//         (
//             concat(pagetype, '_', actiontype) in ('VIPIntroductionPage_Show', 'vipSkillsDoublePrice_Show', 'CouponPage_Show', 'CouponPage_Click', 'CouponPageTimeOver_Close')
//             or
//             (
//                 concat(pagetype, '_', actiontype) = 'IntelligentDeliverySystem_ADS'
//                 and get_json_object(datapool, '$.noticeRequestType') = 'click'
//                 and get_json_object(datapool, '$.requestSuccessFlag') = 1
//                 and get_json_object(datapool, '$.ruleId') in ('1811684724331032576', '1811684970167582722')
//                 and (get_json_object(datapool, '$.adId') is null or get_json_object(datapool, '$.adId') = '')
//             )
//         )
//     group by
//         dt
//         ,productorid
//         ,devid
//         ,concat(pagetype, '_', actiontype)
//         ,lower(get_json_object(datapool, '$.style'))
//         ,get_json_object(datapool, '$.buttonLabel')
//         ,coalesce(case when concat(pagetype, '_', actiontype) in ('CouponPage_Show', 'CouponPage_Click', 'CouponPageTimeOver_Close') then get_json_object(datapool, '$.pageSource') end, '0')
//         ,get_json_object(datapool, '$.source')
//         ,get_json_object(datapool, '$.ruleId')
//     having not_blank(devid)
// )

// select
//     dt
//     ,productorid
//     ,org
//     ,case pageSource when '0' then 'VIP介绍页' when '1' then '答题技巧' end as `来源`
//     ,count(distinct devid) as `优惠券页面展示UV`
//     ,count(distinct case when page_devid is not null then devid end) as `VIP介绍页/答题技巧展示UV`
//     ,count(distinct case when page_over  = '1'  then devid end) as `优惠券倒计时页面UV`
//     ,count(distinct case when page_time = '1' then devid end) as `优惠券页面点击-限时立领UV`
//     ,count(distinct case when page_now = '1' then devid end) as `优惠券页面点击-立即开通UV`
//     ,count(distinct case when page_giveup = '1' then devid end) as `优惠券页面点击-放弃优惠UV`
//     ,count(distinct case when page_close = '1' then devid end) as `优惠券页面点击-关闭UV`
//     ,sum(coalesce(ord_num, 0)) as `下单量`
//     ,sum(coalesce(odd_num, 0)) as `成单量`
//     ,sum(coalesce(odd_pay, 0)) as `银行流水`
//     ,coalesce(payprice, '无支付') as `单价`,

// from
// (
//     select
//         t1.dt
//         ,t1.productorid
//         ,t1.devid
//         ,t1.pageSource
//         ,t1.org
//         ,t2.devid as page_devid
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'time' then '1' else '0' end as page_time --`优惠券页面点击-限时立领UV`
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'now' then '1' else '0' end as page_now --`优惠券页面点击-立即开通UV`
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'giveUp' then '1' else '0' end as page_giveup --`优惠券页面点击-放弃优惠UV`
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'close' then '1' else '0' end as page_close --`优惠券页面点击-关闭UV`
//         ,case when t3.pages = 'CouponPageTimeOver_Close' then '1' else '0' end as page_over --`优惠券页面点击-关闭UV`
//         ,t_pay.ord_num
//         ,t_pay.odd_num
//         ,t_pay.odd_pay
//         ,t_pay.payprice
//     from
//     (
//         select
//             dt
//             ,productorid
//             ,devid
//             ,pageSource
//             ,case when pages = 'IntelligentDeliverySystem_ADS' then rule_id else pages end as org
//         from t_marking
//         where pages in ('CouponPage_Show', 'IntelligentDeliverySystem_ADS')
//         group by dt, productorid, devid, pageSource, case when pages = 'IntelligentDeliverySystem_ADS' then rule_id else pages end
//     ) t1
//     left join
//     (
//         select
//             dt
//             ,productorid
//             ,devid
//             ,case pages when 'VIPIntroductionPage_Show' then '0' when 'vipSkillsDoublePrice_Show' then '1' end as pageSource
//         from t_marking
//         where
//             (
//                 pages = 'VIPIntroductionPage_Show'
//                 and style in ('coupon', 'couponlowpice', 'couponlowprice', 'coupon_2', 'couponlowprice_2', 'coupon_3')
//             )
//             or
//             (
//                 pages = 'vipSkillsDoublePrice_Show'
//                 and source = '1'
//             )
//         group by
//             dt
//             ,productorid
//             ,devid
//             ,case pages when 'VIPIntroductionPage_Show' then '0' when 'vipSkillsDoublePrice_Show' then '1' end
//     ) t2
//     on t1.dt = t2.dt
//     and t1.devid = t2.devid
//     and t1.productorid = t2.productorid
//     and t1.pageSource = t2.pageSource
//     left join
//     (
//         select
//             dt
//             ,productorid
//             ,devid
//             ,button_label
//             ,pageSource
//             ,pages
//         from t_marking
//         where pages in ('CouponPage_Click', 'CouponPageTimeOver_Close')
//         group by dt, productorid, devid, button_label, pageSource, pages
//     ) t3
//     on t1.dt = t3.dt
//     and t1.devid = t3.devid
//     and t1.productorid = t3.productorid
//     and t1.pageSource = t3.pageSource
//     left join
//     (
//         select
//             date_format(ord.addtime,'yyyyMMdd') as dt
//             ,count(ord.id) as ord_num
//             ,count(if(length(ord.paysuccesstime) > 0, ord.id, NULL)) as odd_num
//             ,round(sum(if(length(ord.paysuccesstime) > 0, ord.payprice, 0)), 2) as odd_pay
//             ,info.imei as devid
//             ,info.productid
//             ,ord.payprice
//             ,case when vip.entrance_source like 'VIPIntroductionPage%' then '0' else '1' end as pageSource
//         from hdp_xueche_defaultdb.dbwww58com_dsydt_pay_t_jxedt_business_order ord
//         join hdp_xueche_defaultdb.dbwww58com_dsydt_pay_t_jxedt_business_order_attachinfo info
//         on info.orderid = ord.id
//         join hdp_xueche_defaultdb.dbwww58com_osspeilian_t_jxedt_viporder_source vip
//         on vip.business_order_id = ord.id
//         where
//             date_format(ord.addtime, 'yyyyMMdd') = '${#date(0,0,-1):yyyyMMdd#}'
//             and info.productid in ('1', '3')
//             and info.cartype = '0'
//             and vip.entrance_source like '%coupon%'
//         group by
//             date_format(ord.addtime, 'yyyyMMdd')
//             ,info.imei
//             ,info.productid
//             ,ord.payprice
//             ,case when vip.entrance_source like 'VIPIntroductionPage%' then '0' else '1' end
//     ) t_pay
//     on t1.dt = t_pay.dt
//     and t1.devid = t_pay.devid
//     and t1.productorid = t_pay.productid
//     and t1.pageSource = t_pay.pageSource
//     group by
//         t1.dt
//         ,t1.productorid
//         ,t1.devid
//         ,t1.pageSource
//         ,t1.org
//         ,t2.devid
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'time' then '1' else '0' end
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'now' then '1' else '0' end
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'giveUp' then '1' else '0' end
//         ,case when t3.pages = 'CouponPage_Click' and t3.button_label = 'close' then '1' else '0' end
//         ,case when t3.pages = 'CouponPageTimeOver_Close' then '1' else '0' end
//         ,t_pay.ord_num
//         ,t_pay.odd_num
//         ,t_pay.odd_pay
//         ,t_pay.payprice
// ) t4
// group by dt, productorid, org, case pageSource when '0' then 'VIP介绍页' when '1' then '答题技巧' end, coalesce(payprice, '无支付')
// ;
