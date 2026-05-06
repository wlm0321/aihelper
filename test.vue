// 对应 <el-table-column type="expand">

const ElTable = resolveComponent('el-table')

const ElTableColumn = resolveComponent('el-table-column')

const ElPagination = resolveComponent('el-pagination')

// 定义列配置，方便维护和管理

const columnsConfig = [
  { label: '序号', align: 'center', type: 'index', width: 48 },

  { label: '单位编码', prop: 'aab001', width: 130 },

  { label: '单位名称', prop: 'aab004', width: 230 },

  { label: '社保编码', prop: 'eac001', width: 130 },

  { label: '姓名', prop: 'aac003', width: 80 },

  { label: '证件号码', prop: 'aae135', width: 175 },

  { label: '性别', prop: 'aac004Desc', width: 70 },

  { label: '累计缴费年限', prop: 'month', width: 110 },

  { label: '发放状态', prop: 'aae116Desc', width: 90 },

  { label: '退休类别', prop: 'aic161Desc', width: 110 },

  { label: '退休时间', prop: 'aic162', width: 90 },

  { label: '预发金额', prop: 'yfje', width: 130, showSummary: true },

  { label: '计发金额', prop: 'salary', width: 130, showSummary: true },

  { label: '月增养老金', prop: 'yzylj', width: 130, showSummary: true },

  { label: '补发金额', prop: 'bfje', width: 130, showSummary: true },

  { label: '特殊工种一次性补贴', prop: 'ffze', width: 230, showSummary: true },

  { label: '人员类别', prop: 'eic072Desc', width: 130 },

  { label: '低保标志', prop: 'eic071Desc', minWidth: 130 }
]

return h(
  ElTableColumn,

  { type: 'expand' },

  {
    default: (props) => {
      // 如果你的数据在 scope.row.data 里，请根据实际情况调整

      const rowData = props.row.data.list // 假设数据源

      if (props.row._innerPageSize == null) props.row._innerPageSize = 10

      if (props.row._innerPage == null) props.row._innerPage = 1
      if (props.row._isLoading == null) props.row._isLoading = false

      const total = props.row.data.total

      const pageData = rowData

      const tableWidth = columnsConfig.reduce(
        (sum, col) => sum + (col.width ?? col.minWidth ?? 0),

        0
      )

      return [
        h(
          'div',

          { style: 'padding: 10px 0 10px 10px; font-weight: bold;' },

          `汇总: ${props.row.hz} (${props.row.data.total}项)`
        ),

        h(
          ElTable,

          {
            data: pageData,

            border: true,

            showHeader: false,

            class: 'nested-no-scroll-table',

            style: {
              width: '100%',

              overflowX: 'hidden'
            },
            directives: [{ name: 'loading', value: props.row._isLoading }]
          },

          columnsConfig.map((col) => {
            return h(
              ElTableColumn,

              {
                label: col.label,

                prop: col.prop,

                width: col.width,

                align: col.align
              },

              {
                default: (scope) => {
                  if (col.type === 'index') return scope.$index + 1

                  const key = col.displayProp || col.prop

                  return `${scope.row[key] !== null ? scope.row[key] : ''}`
                }
              }
            )
          })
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
                props.row._innerPageSize = size

                props.row._innerPage = 1

                const payload = {
                  hz: props.row.hz,

                  page: props.row._innerPage,

                  pageSize: props.row._innerPageSize
                }

                api.top.emit('sizeChange', payload)
              },

              onCurrentChange: (page) => {
                if (!api.top._pageList) api.top._pageList = {}
                 props.row._innerPage = page
                const key = props.row.hz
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