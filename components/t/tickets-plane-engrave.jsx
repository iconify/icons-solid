import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qwrtfqbcy.css';
import '../../css/f/f7se-fbvj.css';
import '../../css/q/q-55d_bvt.css';
import '../../css/y/y6vmehx8b.css';
import '../../css/s/s_-pptbwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qwrtfqbcy wm-k"/><path class="f7se-fbvj wm-shadow"/><path class="q-55d_bvt wm-k"/><path class="wm-a y6vmehx8b"/><path class="s_-pptbwx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tickets-plane-engrave"} {...others} />);
}

export default Component;
