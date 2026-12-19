import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x65y9-vcm.css';
import '../../css/m/maeq2wzto.css';
import '../../css/m/mn45j1bmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x65y9-vcm"/><path class="maeq2wzto"/><path class="mn45j1bmi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-tag-twotone"} {...others} />);
}

export default Component;
