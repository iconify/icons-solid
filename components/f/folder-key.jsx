import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/s/swerv6_fg.css';
import '../../css/p/pwmc46b4w.css';
import '../../css/l/l-5ynh4hs.css';
import '../../css/a/ach2ftb_w.css';
import '../../css/h/heio-l4md.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="swerv6_fg"/><path class="pwmc46b4w"/><path class="l-5ynh4hs"/><path class="ach2ftb_w"/><path class="heio-l4md"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-key"} {...others} />);
}

export default Component;
