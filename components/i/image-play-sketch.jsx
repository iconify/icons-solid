import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nw9d4cb0e.css';
import '../../css/z/zlf3rqbkp.css';
import '../../css/m/mjs-f3vwn.css';
import '../../css/p/p8--h9b1v.css';
import '../../css/g/g2986ybkn.css';
import '../../css/s/swr_yzbwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="nw9d4cb0e"/><path class="wm-k zlf3rqbkp"/><path class="mjs-f3vwn wm-a"/><path class="p8--h9b1v wm-k"/><path class="g2986ybkn wm-a"/><path class="swr_yzbwy wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-play-sketch"} {...others} />);
}

export default Component;
