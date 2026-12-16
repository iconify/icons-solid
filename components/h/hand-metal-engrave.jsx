import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p4kpubd1n.css';
import '../../css/y/yfl0vdrcy.css';
import '../../css/l/l82b48b_t.css';
import '../../css/f/fro27xbky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="p4kpubd1n"/><path class="wm-shadow yfl0vdrcy"/><path class="l82b48b_t"/><path class="fro27xbky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-metal-engrave"} {...others} />);
}

export default Component;
