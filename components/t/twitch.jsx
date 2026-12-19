import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hrmsa1bod.css';
import '../../css/m/mhfgenk3f.css';
import '../../css/b/bs9njobkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hrmsa1bod"/><path class="mhfgenk3f"/><path class="bs9njobkk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:twitch"} {...others} />);
}

export default Component;
