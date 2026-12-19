import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/djpicdbes.css';
import '../../css/j/jd86sun9z.css';
import '../../css/e/e9jv18gav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="djpicdbes"/><path class="jd86sun9z"/><path class="e9jv18gav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:warning-2-twotone"} {...others} />);
}

export default Component;
