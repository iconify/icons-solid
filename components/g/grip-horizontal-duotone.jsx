import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7avd1bfl.css';
import '../../css/j/jebmzcbyv.css';
import '../../css/i/i-jx0xbgc.css';
import '../../css/s/s7z8iib5v.css';
import '../../css/j/jq1dngbse.css';
import '../../css/u/u82tp5mut.css';
import '../../css/n/nvn6rlbyt.css';
import '../../css/u/uocukmozw.css';
import '../../css/p/ptg6_h1ya.css';
import '../../css/j/jlc6mib8f.css';
import '../../css/f/fztdnx8bw.css';
import '../../css/z/zxz_i0bau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w7avd1bfl"/><path class="jebmzcbyv"/><path class="i-jx0xbgc"/><path class="s7z8iib5v"/><path class="jq1dngbse"/><path class="u82tp5mut"/><path class="nvn6rlbyt"/><path class="uocukmozw"/><path class="ptg6_h1ya"/><path class="jlc6mib8f"/><path class="fztdnx8bw"/><path class="zxz_i0bau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grip-horizontal-duotone"} {...others} />);
}

export default Component;
