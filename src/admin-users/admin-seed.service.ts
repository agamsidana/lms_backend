import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AdminUserEntity } from './entity/admin-user.entity';
import { Repository } from 'typeorm';
import { AdminRoles } from './enum/roles.enum';
import bcrypt from 'bcrypt';

@Injectable()
export class AdminSeedService {
  constructor(
    @InjectRepository(AdminUserEntity)
    private adminUserRepository: Repository<AdminUserEntity>,
  ) {}

  async seedSuperAdmin() {
    const existingSuperAdmin = await this.adminUserRepository.findOne({
      where: { role: AdminRoles.SUPER_ADMIN },
    });

    if (existingSuperAdmin) {
      console.log('Super Admin Already Exists seeding skipped...');
      return;
    }

    const email = process.env.SUPER_ADMIN_EMAIL;
    const password = process.env.SUPER_ADMIN_PASSWORD;

    const hashedPassword = await bcrypt.hash(password, 10);

    const super_admin = this.adminUserRepository.create({
      email,
      password: hashedPassword,
      role: AdminRoles.SUPER_ADMIN,
    });

    await this.adminUserRepository.save(super_admin);

    console.log('super_admin created successfully');
  }
}
