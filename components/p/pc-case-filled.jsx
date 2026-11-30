import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c2rhccgij.css';
import '../../css/k/kfc744bnc.css';
import '../../css/i/i9shobb7y.css';
import '../../css/m/mpo0wcbat.css';
import '../../css/x/x8xyidb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGZrzG7dPD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c2rhccgij"/><path class="kfc744bnc"/><path class="i9shobb7y"/></mask><g mask="url(#SVGZrzG7dPD)"><path class="mpo0wcbat"/><path class="x8xyidb1n"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pc-case-filled"} {...others} />);
}

export default Component;
