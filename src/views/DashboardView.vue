<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6" v-for="card in statCards" :key="card.label">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon :size="32" :color="card.color"><component :is="card.icon" /></el-icon>
            <div>
              <p class="stat-label">{{ card.label }}</p>
              <p class="stat-value">{{ card.value }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-card style="margin-top: 20px">
      <template #header>快速导航</template>
      <el-empty description="Week 2 起将展示业务数据" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
const statCards = [
  { label: '门店数量', value: '—', icon: 'Shop', color: '#409EFF' },
  { label: '今日订单', value: '—', icon: 'List', color: '#67C23A' },
  { label: '库存预警', value: '—', icon: 'Warning', color: '#E6A23C' },
  { label: '今日营收', value: '—', icon: 'Money', color: '#F56C6C' },
]
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.stat-card {
  cursor: default;
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-label {
  margin: 0;
  color: #909399;
  font-size: 13px;
}

.stat-value {
  margin: 4px 0 0;
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}
</style>
