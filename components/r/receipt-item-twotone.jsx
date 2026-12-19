import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/d/dn92mx0kl.css';
import '../../css/z/z847t2bjn.css';
import '../../css/p/pcexhyb1k.css';
import '../../css/s/skuxybchh.css';
import '../../css/q/qg1h5hbwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="dn92mx0kl"/><path class="z847t2bjn"/><path class="pcexhyb1k"/><path class="skuxybchh"/><path class="qg1h5hbwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-item-twotone"} {...others} />);
}

export default Component;
