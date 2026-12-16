import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yaj7m7bdf.css';
import '../../css/o/o3qzk-b-j.css';
import '../../css/i/i5mu1-mdd.css';
import '../../css/s/sgn_bmkoh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k yaj7m7bdf"/><path class="o3qzk-b-j wm-k"/><path class="i5mu1-mdd wm-k"/><path class="sgn_bmkoh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pichkari-sketch"} {...others} />);
}

export default Component;
