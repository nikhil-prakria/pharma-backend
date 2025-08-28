import * as dotenv from 'dotenv';
import * as path from 'path';

export function config() {
    console.log(process.env.NODE_ENV);
    let envFile = '.env';
    if (process.env.NODE_ENV === 'production') {
        envFile = '.env.production';
    } else if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'local') {
        envFile = '.env.local';
    }
    dotenv.config({ path: path.resolve(process.cwd(), envFile) });
}
