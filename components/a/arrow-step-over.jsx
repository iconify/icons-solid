import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccl-6x_0t.css';
import '../../css/q/qy2wjvotv.css';
import '../../css/e/ec23o83kv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ccl-6x_0t"/><path class="qy2wjvotv"/><circle class="ec23o83kv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-step-over"} {...others} />);
}

export default Component;
