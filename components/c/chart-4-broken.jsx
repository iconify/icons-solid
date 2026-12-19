import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbrll6dor.css';
import '../../css/u/uul5lobil.css';
import '../../css/w/w4zv2r9ny.css';
import '../../css/k/kcuxw-eml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vbrll6dor"/><path class="uul5lobil"/><path class="w4zv2r9ny"/><path class="kcuxw-eml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-4-broken"} {...others} />);
}

export default Component;
