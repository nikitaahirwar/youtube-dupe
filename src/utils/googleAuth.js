const CLIENT_ID =
  "215682002549-98renva139jgaqivv1l6b2pd8ti11u9p.apps.googleusercontent.com";

export const googleLogin = (onSuccess) => {
  const client = window.google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID,

    scope:
      "openid profile email https://www.googleapis.com/auth/youtube.readonly",
    callback: (response) => {
      if (response.error) {
        console.error("Google authentication failed", response);
        return;
      }

      onSuccess(response.access_token);
    },
  });

  client.requestAccessToken();
};

export const getUserProfile = async (accessToken) => {
  const response = await fetch(
    "https://openidconnect.googleapis.com/v1/userinfo",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  return await response.json();
};

export const getSubscriptions = async (accessToken) => {
  const params = new URLSearchParams({
    part: "snippet,contentDetails",
    mine: "true",
    maxResults: "50",
  });

  const response = await fetch(
    `https://youtube.googleapis.com/youtube/v3/subscriptions?${params}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch subscriptions");
  }

  const json = await response.json();

  return json.items;
};

export const getSubscriptionVideos = async (accessToken, subscriptions) => {
  // Step 1: Get subscribed channel IDs
  const channelIds = subscriptions.map(
    (item) => item.snippet.resourceId.channelId,
  );

  // Step 2: Get uploads playlist IDs
  const channelParams = new URLSearchParams({
    part: "contentDetails",
    id: channelIds.join(","),
  });

  const channelResponse = await fetch(
    `https://youtube.googleapis.com/youtube/v3/channels?${channelParams}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!channelResponse.ok) {
    throw new Error("Failed to fetch channels");
  }

  const channelData = await channelResponse.json();

  // Step 3: Get latest videos from each channel
  const playlistResults = await Promise.all(
    channelData.items.map(async (channel) => {
      const playlistId = channel.contentDetails.relatedPlaylists.uploads;

      const params = new URLSearchParams({
        part: "snippet,contentDetails",
        playlistId,
        maxResults: "5",
      });

      const response = await fetch(
        `https://youtube.googleapis.com/youtube/v3/playlistItems?${params}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch channel videos");
      }

      const json = await response.json();
      return json.items;
    }),
  );

  // Step 4: Combine and sort videos
  const allVideos = playlistResults
    .flat()
    .sort(
      (a, b) =>
        new Date(b.snippet.publishedAt) - new Date(a.snippet.publishedAt),
    );

  return allVideos;
};
