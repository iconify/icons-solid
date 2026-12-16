import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bht_y-b2i.css';
import '../../css/f/fwbvtmbbz.css';
import '../../css/x/xd3eh3u-a.css';
import '../../css/k/kjdzv8b3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="bht_y-b2i wm-shadow"/><path class="fwbvtmbbz"/><path class="xd3eh3u-a"/><path class="kjdzv8b3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:forklift"} {...others} />);
}

export default Component;
