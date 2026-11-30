import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/gvs_63qcp.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/z/z0zpbqajx.css';
import '../../css/n/n5r756bmo.css';
import '../../css/t/tbo_s7_qz.css';
import '../../css/f/fnv3mcc_b.css';
import '../../css/f/fgc71dn4j.css';
import '../../css/b/b-im8bnig.css';
import '../../css/u/uuktqvpdj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGsQ4lQ2RZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gvs_63qcp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z0zpbqajx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n5r756bmo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tbo_s7_qz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fnv3mcc_b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fgc71dn4j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b-im8bnig"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uuktqvpdj"/></g></mask><rect mask="url(#SVGsQ4lQ2RZ)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-3x3-off-filled"} {...others} />);
}

export default Component;
