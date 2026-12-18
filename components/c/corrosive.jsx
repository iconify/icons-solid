import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/onk8rbczs.css';
import '../../css/b/b5_1x_b_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="onk8rbczs"/><path class="b5_1x_b_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corrosive"} {...others} />);
}

export default Component;
