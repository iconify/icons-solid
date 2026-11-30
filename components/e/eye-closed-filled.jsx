import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nts4s5l5t.css';
import '../../css/k/klwgbhd9b.css';
import '../../css/z/zryiiz-7b.css';
import '../../css/l/lyta_w31h.css';
import '../../css/m/m9o-uac_o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCPBDmcpm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nts4s5l5t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="klwgbhd9b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zryiiz-7b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lyta_w31h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m9o-uac_o"/></g></mask><rect mask="url(#SVGCPBDmcpm)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eye-closed-filled"} {...others} />);
}

export default Component;
