import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dn-2arr_o.css';
import '../../css/t/ti64wkkfr.css';
import '../../css/p/pwk5zhnvi.css';
import '../../css/t/tjdu10rlv.css';
import '../../css/q/qwls1coij.css';
import '../../css/k/kohkbngko.css';
import '../../css/w/w4hnpzb4d.css';
import '../../css/e/eo3f1ov7t.css';
import '../../css/w/wiow8sdkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dn-2arr_o wm-k"/><path class="ti64wkkfr wm-k"/><path class="pwk5zhnvi wm-k"/><path class="tjdu10rlv wm-k"/><path class="qwls1coij wm-shine"/><path class="kohkbngko wm-k"/><path class="w4hnpzb4d wm-k"/><path class="eo3f1ov7t wm-k"/><path class="wiow8sdkx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:taco"} {...others} />);
}

export default Component;
