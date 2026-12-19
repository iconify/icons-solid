import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7y886big.css';
import '../../css/v/v5512os1p.css';
import '../../css/p/po7410n6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q7y886big"/><path class="v5512os1p"/><path class="po7410n6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-cross-broken"} {...others} />);
}

export default Component;
