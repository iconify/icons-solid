import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j1-5r9bqm.css';
import '../../css/d/dvg-xcbmf.css';
import '../../css/n/nilki5bxk.css';
import '../../css/k/kv1bw57od.css';
import '../../css/t/tuoxgzbqa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j1-5r9bqm"/><path class="dvg-xcbmf"/><path class="nilki5bxk"/><path class="kv1bw57od"/><path class="tuoxgzbqa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-money-outline"} {...others} />);
}

export default Component;
