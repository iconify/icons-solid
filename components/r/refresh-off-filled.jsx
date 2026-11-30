import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uoxqamick.css';
import '../../css/v/vxr-ddbnw.css';
import '../../css/j/jfkhqbcut.css';
import '../../css/b/bkwzn3blh.css';
import '../../css/m/mkg3ehvar.css';
import '../../css/q/qrq72_-8x.css';
import '../../css/e/e1-21wt_n.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGW5PFlbdi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uoxqamick"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vxr-ddbnw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jfkhqbcut"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bkwzn3blh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mkg3ehvar"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qrq72_-8x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e1-21wt_n"/></g></mask><rect mask="url(#SVGW5PFlbdi)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:refresh-off-filled"} {...others} />);
}

export default Component;
