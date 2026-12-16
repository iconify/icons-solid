import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pn1izzbbg.css';
import '../../css/w/wc5icnb5g.css';
import '../../css/j/j7heflb0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="pn1izzbbg"/><path class="wc5icnb5g"/><path class="j7heflb0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-down-sketch"} {...others} />);
}

export default Component;
