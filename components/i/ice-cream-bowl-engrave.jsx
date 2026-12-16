import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/utuddtb7j.css';
import '../../css/y/y95qhuy_l.css';
import '../../css/r/rbbcsvbox.css';
import '../../css/o/ou785qbjd.css';
import '../../css/m/mlrnwjczr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="utuddtb7j wm-k"/><path class="wm-a y95qhuy_l"/><path class="rbbcsvbox wm-shadow"/><path class="ou785qbjd wm-k"/><path class="mlrnwjczr wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ice-cream-bowl-engrave"} {...others} />);
}

export default Component;
