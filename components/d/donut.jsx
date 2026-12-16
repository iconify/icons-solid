import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qyzbm2v5d.css';
import '../../css/a/a83q2zbms.css';
import '../../css/o/ooyzxmc1r.css';
import '../../css/e/e_ryaebbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qyzbm2v5d"/><path class="a83q2zbms wm-shine"/><path class="ooyzxmc1r wm-k"/><path class="e_ryaebbr wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:donut"} {...others} />);
}

export default Component;
