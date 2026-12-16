import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t9lytnbfm.css';
import '../../css/n/n3mx9qbkk.css';
import '../../css/j/jw6_jhlev.css';
import '../../css/r/rik1177qc.css';
import '../../css/k/ke8zg5bln.css';
import '../../css/g/g391ixcup.css';
import '../../css/i/i3dut2lef.css';
import '../../css/i/iff4o1bmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t9lytnbfm"/><path class="n3mx9qbkk wm-a"/><path class="jw6_jhlev"/><path class="rik1177qc"/><path class="ke8zg5bln wm-a"/><path class="g391ixcup"/><circle class="i3dut2lef wm-deco"/><circle class="iff4o1bmd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:christmas-candle-duo"} {...others} />);
}

export default Component;
