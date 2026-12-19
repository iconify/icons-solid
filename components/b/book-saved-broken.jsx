import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r5a0mcbwx.css';
import '../../css/o/oj7uxbvhy.css';
import '../../css/g/gpir_x_jl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r5a0mcbwx"/><path class="oj7uxbvhy"/><path class="gpir_x_jl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-saved-broken"} {...others} />);
}

export default Component;
