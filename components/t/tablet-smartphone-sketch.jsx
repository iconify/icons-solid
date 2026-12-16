import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mhfaxbb-g.css';
import '../../css/n/n8r37ac_j.css';
import '../../css/t/tbzhb4bzz.css';
import '../../css/a/a4odmy94o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="mhfaxbb-g"/><path class="n8r37ac_j wm-k"/><path class="tbzhb4bzz wm-k"/><path class="a4odmy94o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tablet-smartphone-sketch"} {...others} />);
}

export default Component;
