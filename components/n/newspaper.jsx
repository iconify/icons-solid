import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qpun4616z.css';
import '../../css/w/wu6jc3b7c.css';
import '../../css/k/kknpy4b9l.css';
import '../../css/q/qn571nbzo.css';
import '../../css/q/q-adgvbdx.css';
import '../../css/r/rrblyab6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qpun4616z"/><path class="wu6jc3b7c"/><path class="kknpy4b9l wm-shine"/><path class="qn571nbzo wm-k"/><path class="q-adgvbdx wm-a"/><path class="rrblyab6q wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:newspaper"} {...others} />);
}

export default Component;
