import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mi2ev9yqz.css';
import '../../css/v/v036dzbyy.css';
import '../../css/p/ps9quvbcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mi2ev9yqz"/><path class="v036dzbyy"/><path class="ps9quvbcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-2-twotone"} {...others} />);
}

export default Component;
