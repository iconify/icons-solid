import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/c/cgez51bru.css';
import '../../css/q/qha2xmbob.css';
import '../../css/q/qtoj5ih5j.css';
import '../../css/z/zh9rmeazc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="cgez51bru"/><path class="qha2xmbob"/><path class="qtoj5ih5j"/><path class="zh9rmeazc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-1"} {...others} />);
}

export default Component;
