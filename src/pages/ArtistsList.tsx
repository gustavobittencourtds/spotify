import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import axios from "axios";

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

type SpotifySearchResponse = {
  artists: {
    items: SpotifyArtist[];
  };
};

export function ArtistsList() {
  const {data, isLoading} = useQuery({
    queryKey: ['get-artists'],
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

      const artistsResponse = await axios.get<SpotifySearchResponse>(
        'https://api.spotify.com/v1/search',
        {
          params: {
            q: 'genre:rock',
            type: 'artist',
            limit: 20,
          },
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      return artistsResponse.data.artists.items;
    },
  });

  if (isLoading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="flex flex-col gap-2 p-4">
      <h1>Artists List</h1>

      {data?.map((artist: SpotifyArtist) => (
        <Link key={artist.id} to={`/artist/${artist.id}`}>
          {artist.name}
        </Link>
      ))}

    </div>
  );
}