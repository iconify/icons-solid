import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o5ti_hb_v.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/k/kjfjlfq0x.css';
import '../../css/m/mhqt-holx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="o5ti_hb_v"/><path class="fowo-6w1j"/><path class="kjfjlfq0x"/><path class="mhqt-holx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:code-window"} {...others} />);
}

export default Component;
