import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gvs_63qcp.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/z/z0zpbqajx.css';
import '../../css/n/n5r756bmo.css';
import '../../css/t/tbo_s7_qz.css';
import '../../css/f/fnv3mcc_b.css';
import '../../css/f/fgc71dn4j.css';
import '../../css/b/b-im8bnig.css';
import '../../css/u/uuktqvpdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gvs_63qcp"/><path class="sxs-rfblv"/><path class="z0zpbqajx"/><path class="n5r756bmo"/><path class="tbo_s7_qz"/><path class="fnv3mcc_b"/><path class="fgc71dn4j"/><path class="b-im8bnig"/><path class="uuktqvpdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-3x3-off"} {...others} />);
}

export default Component;
