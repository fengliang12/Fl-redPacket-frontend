import { Grid, Paper, Typography } from '@mui/material'
import { atom, useAtom } from 'jotai'
import { redPacketContractAtom } from './AddRedPacket'

const Dashboard = () => {
  const [redPacketState] = useAtom(redPacketContractAtom)


  return (
    <div className='Dashboard'>
      <Typography variant="h5" className="!mb-6 font-semibold text-center">
        平台统计
      </Typography>
      <Grid container spacing={3} className='!mb-6'>
        <Grid item xs={6} md={3}>
          <Paper className="p-4 text-center">
            <Typography variant="h4" className="font-bold text-primary-600">
              {redPacketState?.count}
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              总红包数
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper className="p-4 text-center">
            <Typography variant="h4" className="font-bold text-secondary-600">
              {redPacketState?.isEqual ? '是' : '否'}
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              是否等额发放
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper className="p-4 text-center">
            <Typography variant="h4" className="font-bold text-green-600">
              {Number(redPacketState?.balance).toFixed(6)}
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              总金额 (ETH)
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper className="p-4 text-center"
            onClick={() => window.open(`https://sepolia.etherscan.io/address/${redPacketState?.address}`, '_blank')}
          >
            <Typography
              variant="h4"
              className="font-bold text-orange-600 cursor-pointer hover:text-orange-700 transition-colors"
              title="点击查看合约详情"
            >
              {redPacketState?.address?.slice(0, 4)}...{redPacketState?.address?.slice(-4)}
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              红包合约地址（点击查看）
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </div>
  )
}

export default Dashboard