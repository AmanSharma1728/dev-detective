import "../scss/Details.scss";

const Details = ({ userData, isDark }) => {
  if (userData) {
    const {
      login,
      avatar_url,
      name,
      html_url,
      bio,
      twitter_username,
      following,
      followers,
      public_repos,
      created_at,
      location,
      company,
      blog,
    } = userData.data;

    const date = new Date(created_at).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    return (
      <div className={`details-shown ${isDark ? "dark-mode" : ""}`}>
        <div className="profile-pic">
          <img src={avatar_url} alt="" />
        </div>

        <div className="complete-details">
          <div className="name-date">
            <div className={`name ${isDark ? "dark-mode" : ""}`}>{name}</div>
            <div className="joining-date">Joined {date}</div>
          </div>
          <div className="profile-link">
            <a href={html_url}>@{login}</a>
          </div>

          <div className="bio">{bio}</div>

          <div className={`numerical-data ${isDark ? "dark-mode" : ""}`}>
            <ul>
              <li>
                <div className="heading">Repos</div>
                <div className={`number ${isDark ? "dark-mode" : ""}`}>
                  {public_repos}
                </div>
              </li>
              <li>
                <div className="heading">Followers</div>
                <div className={`number ${isDark ? "dark-mode" : ""}`}>
                  {followers}
                </div>
              </li>
              <li>
                <div className="heading">Following</div>
                <div className={`number ${isDark ? "dark-mode" : ""}`}>
                  {following}
                </div>
              </li>
            </ul>
          </div>

          <div className="other-profiles">
            <div className="profile location">
              <div className="icon">
                <i className="ri-map-pin-fill"></i>
              </div>
              <div className="text">{location}</div>
            </div>

            <div className="profile linkedin">
              <div className="icon">
                <i className="ri-link"></i>
              </div>
              <div className="text">{blog}</div>
            </div>

            <div className="profile twitter">
              <div className="icon">
                <i className="ri-twitter-x-line"></i>
              </div>
              <div className="twitter-link text">
                <a href={`https://twitter.com/${twitter_username}`}>
                  @{twitter_username}
                </a>
              </div>
            </div>

            <div className="profile company">
              <div className="icon">
                <i className="ri-building-line"></i>
              </div>
              <div className="text">{company}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`details-not-shown ${isDark ? "dark-mode" : ""}`}>
      <div className="header">
        <ul>
          <li>Repos</li>
          <li>Followers</li>
          <li>Following</li>
        </ul>
      </div>
      <div className="user-details">
        <i className="ri-map-pin-fill"></i>
        <i className="ri-link"></i>
        <i className="ri-twitter-x-line"></i>
        <i className="ri-building-line"></i>
      </div>
    </div>
  );
};

export default Details;
