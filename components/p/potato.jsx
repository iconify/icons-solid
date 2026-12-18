import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xt6u20bgj.css';
import '../../css/j/jahwjeewi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xt6u20bgj"/><path class="jahwjeewi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:potato"} {...others} />);
}

export default Component;
