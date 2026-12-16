import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/c1yh0ybue.css';
import '../../css/j/j2b-pybff.css';
import '../../css/c/cyh8tlb7t.css';
import '../../css/n/n7304srmn.css';
import '../../css/t/tm3x6gb1o.css';
import '../../css/n/ndgdqzn6x.css';
import '../../css/k/k_dj_ablb.css';
import '../../css/w/wvqf8nb8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="c1yh0ybue"/><path class="j2b-pybff"/><path class="cyh8tlb7t wm-shine"/><path class="n7304srmn wm-k"/><path class="tm3x6gb1o wm-a"/><path class="ndgdqzn6x wm-s"/><path class="k_dj_ablb"/><path class="wvqf8nb8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bell-minus"} {...others} />);
}

export default Component;
