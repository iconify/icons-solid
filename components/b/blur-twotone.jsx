import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f-7y80_hs.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/g/g_6a5-w8o.css';
import '../../css/t/t-jby4bwk.css';
import '../../css/d/drymodbnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f-7y80_hs"/><g class="q6jngzbaq"><path class="dxon-mtqm"/><path class="g_6a5-w8o"/><path class="t-jby4bwk"/><path class="drymodbnj"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blur-twotone"} {...others} />);
}

export default Component;
