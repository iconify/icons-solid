import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tol51abhp.css';
import '../../css/j/j5825tbqa.css';
import '../../css/o/opgh-pbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tol51abhp"/><path class="j5825tbqa"/><path class="opgh-pbxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:food-processor"} {...others} />);
}

export default Component;
