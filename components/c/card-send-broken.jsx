import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/d/dgau_7bfl.css';
import '../../css/l/lhba-cm3a.css';
import '../../css/n/nspg68tbq.css';
import '../../css/t/t1zhfnb_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="dgau_7bfl"/><path class="lhba-cm3a"/><path class="nspg68tbq"/><path class="t1zhfnb_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-send-broken"} {...others} />);
}

export default Component;
