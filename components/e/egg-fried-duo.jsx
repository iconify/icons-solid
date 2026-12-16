import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w98ezubau.css';
import '../../css/p/pnjo7b36v.css';
import '../../css/c/cqoe4sbah.css';
import '../../css/w/w5kcn8f7z.css';
import '../../css/a/aob-x7bdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w98ezubau wm-k"/><path class="pnjo7b36v wm-a"/><path class="cqoe4sbah wm-k"/><path class="w5kcn8f7z wm-a"/><path class="aob-x7bdz wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:egg-fried-duo"} {...others} />);
}

export default Component;
