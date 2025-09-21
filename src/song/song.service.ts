import { Injectable } from '@nestjs/common';
import { CreateSongInput } from './dto/create-song.input';
import { UpdateSongInput } from './dto/update-song.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Song } from './entities/song.entity';
import { DeleteResult, Repository, UpdateResult } from 'typeorm';

@Injectable()
export class SongService {
  constructor(
    @InjectRepository(Song)
    private readonly songRepository: Repository<Song>,
  ) {}

  async create(createSongInput: CreateSongInput) {
    const newSong = this.songRepository.create(createSongInput);
    await this.songRepository.save(newSong);
    return newSong;
  }

  findAll(): Promise<Song[]> {
    return this.songRepository.find();
  }

  findOne(id: string) {
    return this.songRepository.findOneOrFail({ where: { id } });
  }

  update(id: string, updateSongInput: UpdateSongInput): Promise<UpdateResult> {
    return this.songRepository.update({ id }, updateSongInput);
  }

  remove(id: string): Promise<DeleteResult> {
    return this.songRepository.delete(id);
  }
}
