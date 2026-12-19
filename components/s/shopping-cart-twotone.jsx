import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/voe2mpb7y.css';
import '../../css/r/r1sgylbjy.css';
import '../../css/c/cpezrsbaz.css';
import '../../css/j/jr_q0ybcz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="voe2mpb7y"/><path class="r1sgylbjy"/><path class="cpezrsbaz"/><path class="jr_q0ybcz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-cart-twotone"} {...others} />);
}

export default Component;
