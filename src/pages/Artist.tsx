import { Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type ArtistParams = {
  artistId: string;
}

type SpotifyArtist = {
  id: string;
  name: string;
  external_urls: {
    spotify: string;
  };
  followers: {
    href: string | null;
    total: number;
  };
  genres: string[];
  href: string;
  images: Array<{
    url: string;
    height: number;
    width: number;
  }>;
  popularity: number;
  type: string;
  uri: string;
};

export function Artist() {
  const params = useParams<ArtistParams>();

  const { data: artist, isLoading } = useQuery({
    queryKey: ['get-artist', params.artistId],
    queryFn: async () => {
      const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
      const clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

      const tokenResponse = await axios.post(
        'https://accounts.spotify.com/api/token',
        new URLSearchParams({
          'grant_type': 'client_credentials',
        }),
        {
          auth: {
            username: clientId,
            password: clientSecret,
          },
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      const token = tokenResponse.data.access_token;

      const artistResponse = await axios.get<SpotifyArtist>(
        `https://api.spotify.com/v1/artists/${params.artistId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      return artistResponse.data;
    },
    enabled: !!params.artistId,
  });

  if (!params.artistId) {
    return <Navigate replace to="/" />;
  }

  if (isLoading) {
    return <div>Carregando detalhes do artista...</div>;
  }

  return (
    <>
      {artist && (
        <div className="p-4">
          <h1>{artist.name}</h1>
          <p>Popularidade: {artist.popularity}</p>
          <p>Seguidores: {artist.followers.total}</p>
          <p>Gêneros: {artist.genres.join(', ')}</p>
          
          {artist.images[0] && (
            <img 
              src={artist.images[0].url} 
              alt={artist.name} 
              style={{ width: '200px', height: '200px' }}
            />
          )}
        </div>
      )}
    </>
  );
}