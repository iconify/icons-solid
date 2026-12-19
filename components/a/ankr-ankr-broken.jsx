import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/x/xvp26gbsr.css';
import '../../css/s/skh2cfh_k.css';
import '../../css/p/pu_3l5pjw.css';
import '../../css/h/hxovmhbeu.css';
import '../../css/c/ciwkdcbpl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="xvp26gbsr"/><path class="skh2cfh_k"/><path class="pu_3l5pjw"/><path class="hxovmhbeu"/><path class="ciwkdcbpl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ankr-ankr-broken"} {...others} />);
}

export default Component;
