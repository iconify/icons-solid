import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j063l_bpx.css';
import '../../css/f/fft2s9byp.css';
import '../../css/w/w5htzst9d.css';
import '../../css/r/rq0acdbhu.css';
import '../../css/q/q8vdfbk1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="j063l_bpx wm-k"/><path class="fft2s9byp wm-s"/><path class="w5htzst9d wm-shadow"/><path class="rq0acdbhu wm-k"/><path class="q8vdfbk1f wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-cog-engrave"} {...others} />);
}

export default Component;
