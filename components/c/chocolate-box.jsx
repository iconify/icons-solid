import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jmroy3ati.css';
import '../../css/v/v2ey514tl.css';
import '../../css/k/k8pcjzbtm.css';
import '../../css/c/ctoihr2tb.css';
import '../../css/f/f3a3mabzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jmroy3ati"/><path class="v2ey514tl wm-shine"/><path class="k8pcjzbtm wm-k"/><path class="ctoihr2tb wm-a"/><path class="f3a3mabzp wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chocolate-box"} {...others} />);
}

export default Component;
