import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hmt12pb6f.css';
import '../../css/f/fgw0mhb0k.css';
import '../../css/m/mum2vq3xt.css';
import '../../css/p/pc_b6na8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="hmt12pb6f"/><path class="fgw0mhb0k wm-k"/><path class="mum2vq3xt wm-k"/><path class="pc_b6na8b wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rose-bouquet-sketch"} {...others} />);
}

export default Component;
