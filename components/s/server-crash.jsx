import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e8dsy_4xe.css';
import '../../css/s/sczjsxfuk.css';
import '../../css/k/ky1d6yzjf.css';
import '../../css/c/cl0fc35oz.css';
import '../../css/s/shv3vybkc.css';
import '../../css/l/l1ymd70bn.css';
import '../../css/u/u79e1xb5s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="e8dsy_4xe wm-shadow"/><path class="sczjsxfuk"/><path class="ky1d6yzjf"/><path class="cl0fc35oz"/><path class="shv3vybkc"/><path class="l1ymd70bn"/><path class="u79e1xb5s wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:server-crash"} {...others} />);
}

export default Component;
