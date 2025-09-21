import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { SongService } from './song.service';
import { CreateSongInput } from './dto/create-song.input';
import { UpdateSongInput } from './dto/update-song.input';
import { Song } from '../graphql';
import { DeleteResult, UpdateResult } from 'typeorm';

@Resolver('Song')
export class SongResolver {
  constructor(private readonly songService: SongService) {}

  @Mutation('createSong')
  create(
    @Args('createSongInput') createSongInput: CreateSongInput,
  ): Promise<Song> {
    return this.songService.create(createSongInput);
  }

  @Query('songs')
  findAll(): Promise<Song[]> {
    return this.songService.findAll();
  }

  @Query('song')
  findOne(@Args('id') id: string): Promise<Song> {
    return this.songService.findOne(id);
  }

  @Mutation('updateSong')
  update(
    @Args('updateSongInput') updateSongInput: UpdateSongInput,
    @Args('id') id: string,
  ): Promise<UpdateResult> {
    return this.songService.update(id, updateSongInput);
  }

  @Mutation('removeSong')
  remove(@Args('id') id: string): Promise<DeleteResult> {
    return this.songService.remove(id);
  }
}
