import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xjjbtm58t.css';
import '../../css/t/t7bm51b8j.css';
import '../../css/e/e-m1i5bgg.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xjjbtm58t"/><path class="t7bm51b8j wm-shine"/><path class="e-m1i5bgg wm-k"/><path class="wm-a x64w0obso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:square-split-horizontal"} {...others} />);
}

export default Component;
