// 对应 <el-table-column type="expand">
const ElTable = resolveComponent('el-table')
const ElTableColumn = resolveComponent('el-table-column')
const ElPagination = resolveComponent('el-pagination')
// 定义列配置，方便维护和管理
const columnsConfig = [
    { label: '序号', align: 'center', type: 'index',width:48 },
    { label: '业务类型', prop: 'aaa121Desc',width:120 },
    { label: '险种类型', prop: 'aae140Desc' ,width:120 },
    { label: '业务期', prop: 'aae002' ,width:100 },
    { label: '征收方式', prop: 'aab033Desc',width:100 },
    { label: '应征人数', prop: 'aab119' ,width:100},
    { label: '单位应缴金额', prop: 'aae020',width:130,showSummary:true  },
    { label: '个人应缴金额', prop: 'aae022',width:130,showSummary:true },
    { label: '财政应拨款金额', prop: 'aae024',width:130,showSummary:true },
    { label: '个账应缴统筹金额', prop: 'aae026',width:130 ,showSummary:true},
    { label: '应缴总金额', prop: 'aae058',width:130 ,showSummary:true},
    { label: '特殊标志', prop: 'ezd001Desc',width:130 },
    { label: '足额到账标志', prop: 'aae078Desc',minWidth:160 }
]

return h(
    ElTableColumn,
    { type: 'expand' },
    {
        default: (props) => { // 注意：这里的 props 是展开行的作用域数据
            // 这里的 props.row 才是当前行的数据
            // 如果你的数据在 scope.row.data 里，请根据实际情况调整
            const rowData = props.row.data?.list // 假设数据源
              if (props.row._innerPageSize == null) props.row.data._innerPageSize = 10
              props.row._innerPageSize =  props.row.data.pageSize
             if (props.row._innerPage == null) props.row._innerPage = 1
             props.row._innerPage =  props.row.data.pageNum
             if (props.row._isLoading == null) props.row._isLoading = false
              const total = props.row.data.total

            return [
                h('div', { style: 'padding: 10px 0 10px 10px; font-weight: bold;' }, `年度: ${props.row.groupName} (${total}项)`),
                h(
                    'div',
                    { style: { position: 'relative' } },
                    [
                        h(
                            ElTable,
                            {
                                data: rowData,
                                border: true,
                                class: 'nested-no-scroll-table',
                                showOverflowTooltip: true,
                                tooltipOptions: { placement: 'left' },
                                showHeader: false,
                                style: {
                                    width: '100%',
                                    overflow: 'hidden'
                                }
                            },
                            columnsConfig.map(col => {
                                return h(ElTableColumn, {
                                    label: col.label,
                                    prop: col.prop,
                                    width: col.width,
                                    align: col.align
                                }, {
                                    default: (scope) => {
                                        if (scope.$index === rowData.length - 1) {
                                            if (col.showSummary) {
                                                const key = col.prop || col.displayProp
                                                const val = scope.row[key]
                                                if (val === 0 || val === '0') return val
                                                return val || ''
                                            }
                                            return ''
                                        }
                                        if (col.type === 'index') return scope.$index + 1
                                        const key = col.prop || col.displayProp
                                        const val = scope.row[key]
                                        if (val === 0 || val === '0') return val
                                        return val || ''
                                    }
                                })
                            })
                        ),
                        props.row._isLoading
                            ? h(
                                'div',
                                {
                                    style: {
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'rgba(255,255,255,.75)',
                                        zIndex: 10,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }
                                },
                                '加载中...'
                            )
                            : null
                    ]
                ),
                 h(
          'div',

          {
            style: 'width: 100%; box-sizing: border-box; padding: 8px 0px 0 20px; text-align: right;'
          },

          [
            h(ElPagination, {
              currentPage: props.row._innerPage,

              pageSize: props.row._innerPageSize,

              pageSizes: [10, 20, 50],

              layout: 'total, sizes, prev, pager, next, jumper',

              total,

              onSizeChange: (size) => {
                 if (!api.top._pageList) api.top._pageList = {}
                props.row._innerPageSize = size
                props.row._innerPage = 1
                 const key = props.row.groupName
                api.top._pageList[key] = {
                  pageNo:  props.row._innerPage,
                  pageSize: props.row._innerPageSize
                }

                const payload = {
                  pageList: api.top._pageList
                }
               let name = api.findType('dataTable')?.name
                api.getRenderRule(name).on.pageChange(payload)
              },

              onCurrentChange: (page) => {
                if (!api.top._pageList) api.top._pageList = {}
                
                 props.row._innerPage = page
                const key = props.row.groupName
                api.top._pageList[key] = {
                  pageNo:  props.row._innerPage,
                  pageSize: props.row._innerPageSize
                }

                const payload = {
                  pageList: api.top._pageList
                }

                let name = api.findType('dataTable')?.name
                api.getRenderRule(name).on.pageChange(payload)
              }
            })
          ]
        )
            ]
        }
    }
)
