import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ec8ut1b_h.css';
import '../../css/z/zggie-bju.css';
import '../../css/n/n676ytb3j.css';
import '../../css/p/p5_or4b7e.css';
import '../../css/s/sbu-whbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ec8ut1b_h"/><path class="zggie-bju"/><path class="n676ytb3j"/><path class="p5_or4b7e"/><path class="sbu-whbya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-text-broken"} {...others} />);
}

export default Component;
