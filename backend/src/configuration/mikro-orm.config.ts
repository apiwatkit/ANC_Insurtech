import 'dotenv/config';
import { defineConfig } from '@mikro-orm/mysql';
import { Migrator } from '@mikro-orm/migrations';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import configuration from './index';
import { SeedManager } from '@mikro-orm/seeder';

const config = configuration();

export default defineConfig({
  ...config.database,

  entities: ['dist/**/*.entity.js'],
  entitiesTs: ['src/**/*.entity.ts'],

  metadataProvider: TsMorphMetadataProvider,

  extensions: [Migrator, SeedManager],

  migrations: {
    path: './dist/migrations',
    pathTs: './src/migrations',
    emit: 'ts',
  },

  seeder: {
    path: './dist/seeders',
    pathTs: './src/seeders',
    emit: 'ts',
  },
});
