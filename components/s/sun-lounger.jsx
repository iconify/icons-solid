import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vroxlin8l.css';
import '../../css/i/ihb9wz9qj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vroxlin8l"/><circle class="ihb9wz9qj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sun-lounger"} {...others} />);
}

export default Component;
