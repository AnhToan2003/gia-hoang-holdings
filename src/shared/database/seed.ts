import { hash } from 'bcryptjs'
import { prisma } from './prisma'

async function main() {
  const hashedPassword = await hash('admin123', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@gianguyen.vn' },
    update: { password: hashedPassword },
    create: {
      name: 'Admin',
      email: 'admin@gianguyen.vn',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  await prisma.land.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Mặt bằng kinh doanh Nguyễn Huệ',
        description: 'Vị trí vàng trung tâm TP.HCM, 120m², phù hợp nhà hàng và cafe cao cấp.',
        address: '123 Nguyễn Huệ',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 1',
        lat: 10.7769,
        lng: 106.7009,
        area: 120,
        monthlyRent: 50_000_000,
        currency: 'VND',
        negotiable: true,
        depositMonths: 3,
        status: 'AVAILABLE',
        purpose: ['RESTAURANT', 'CAFE'],
        images: [],
        ownerId: admin.id,
      },
      {
        title: 'Mặt bằng Thảo Điền thích hợp thể thao',
        description: 'Không gian mở 250m², sân parking riêng, khu dân cư cao cấp Quận 2.',
        address: '45 Xuân Thủy',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 2',
        lat: 10.8031,
        lng: 106.7322,
        area: 250,
        monthlyRent: 35_000_000,
        currency: 'VND',
        negotiable: false,
        depositMonths: 2,
        status: 'AVAILABLE',
        purpose: ['SPORTS', 'SHOP'],
        images: [],
        ownerId: admin.id,
      },
      {
        title: 'Mặt bằng góc 2 mặt tiền Lê Văn Sỹ',
        description: 'Góc 2 mặt tiền đắc địa, 180m², lý tưởng cho chuỗi F&B hoặc showroom.',
        address: '200 Lê Văn Sỹ',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 3',
        lat: 10.7891,
        lng: 106.6814,
        area: 180,
        monthlyRent: 42_000_000,
        currency: 'VND',
        negotiable: true,
        depositMonths: 3,
        status: 'RESERVED',
        purpose: ['RESTAURANT', 'SHOP', 'CAFE'],
        images: [],
        ownerId: admin.id,
      },
    ],
  })

  await prisma.service.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Tư vấn thiết kế quán cafe',
        description: 'Gói tư vấn thiết kế không gian quán cafe chuẩn thương hiệu, tối ưu trải nghiệm khách.',
        category: 'CAFE',
        address: '10 Lê Lợi',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 1',
        lat: 10.7743,
        lng: 106.7023,
        startingFrom: 15_000_000,
        currency: 'VND',
        unit: 'project',
        status: 'ACTIVE',
        features: ['Tư vấn concept', 'Thiết kế nội thất', 'Hỗ trợ thi công'],
        images: [],
        providerId: admin.id,
      },
      {
        title: 'Setup nhà hàng trọn gói',
        description: 'Dịch vụ setup nhà hàng từ A–Z: thiết kế, thi công, trang thiết bị.',
        category: 'RESTAURANT',
        address: '88 Võ Văn Tần',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 3',
        lat: 10.7756,
        lng: 106.6883,
        startingFrom: 50_000_000,
        currency: 'VND',
        unit: 'project',
        status: 'ACTIVE',
        features: ['Thiết kế 3D', 'Thi công', 'Lắp đặt thiết bị', 'Bảo hành 12 tháng'],
        images: [],
        providerId: admin.id,
      },
    ],
  })

  await prisma.construction.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Xây dựng quán cafe phong cách Industrial',
        description: 'Dự án hoàn thiện 200m² quán cafe Industrial tại Quận 7, bàn giao đúng tiến độ.',
        type: 'FIT_OUT',
        address: '22 Nguyễn Thị Thập',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 7',
        lat: 10.7285,
        lng: 106.7218,
        area: 200,
        estimatedCost: 300_000_000,
        currency: 'VND',
        pricePerSqm: 1_500_000,
        negotiable: true,
        duration: '45 ngày',
        status: 'COMPLETED',
        images: [],
        projectOwnerId: admin.id,
      },
      {
        title: 'Cải tạo sân thể thao đa năng',
        description: 'Cải tạo 500m² thành sân thể thao đa năng: bóng đá mini, cầu lông, gym.',
        type: 'RENOVATION',
        address: '100 Phạm Văn Đồng',
        city: 'TP. Hồ Chí Minh',
        district: 'Bình Thạnh',
        lat: 10.8112,
        lng: 106.7124,
        area: 500,
        estimatedCost: 800_000_000,
        currency: 'VND',
        pricePerSqm: 1_600_000,
        negotiable: true,
        duration: '90 ngày',
        status: 'IN_PROGRESS',
        images: [],
        projectOwnerId: admin.id,
      },
    ],
  })

  console.log('Seed completed.')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
