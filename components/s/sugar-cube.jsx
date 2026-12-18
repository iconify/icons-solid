import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp3zs5b8j.css';
import '../../css/x/x5adffybh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tp3zs5b8j"/><path class="x5adffybh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sugar-cube"} {...others} />);
}

export default Component;
