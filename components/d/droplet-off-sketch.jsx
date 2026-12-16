import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u2f02abkn.css';
import '../../css/f/fxctnac1v.css';
import '../../css/x/x3mlwbbww.css';
import '../../css/g/gwcgtbjoc.css';
import '../../css/w/wur58bcbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="u2f02abkn"/><path class="fxctnac1v wm-k"/><path class="wm-s x3mlwbbww"/><path class="gwcgtbjoc wm-k"/><path class="wm-s wur58bcbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:droplet-off-sketch"} {...others} />);
}

export default Component;
