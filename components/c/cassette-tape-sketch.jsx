import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xlp1_x6_j.css';
import '../../css/c/chfrfdpoe.css';
import '../../css/f/fopndwvih.css';
import '../../css/x/xy7oos4bm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="xlp1_x6_j"/><path class="chfrfdpoe wm-a"/><path class="fopndwvih wm-k"/><path class="wm-a xy7oos4bm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cassette-tape-sketch"} {...others} />);
}

export default Component;
