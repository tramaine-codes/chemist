#!/usr/bin/env node
import { Program } from './program.js';

Program.from(console.log).run(process.argv);
