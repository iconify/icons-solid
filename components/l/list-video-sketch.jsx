import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x109u80-t.css';
import '../../css/e/el0hnud3n.css';
import '../../css/n/n39t9mu4x.css';
import '../../css/y/yb-uwvfxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="x109u80-t"/><path class="el0hnud3n wm-k"/><path class="n39t9mu4x wm-k"/><path class="wm-a yb-uwvfxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:list-video-sketch"} {...others} />);
}

export default Component;
