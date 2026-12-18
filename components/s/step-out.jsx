import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xco9fqbta.css';
import '../../css/p/pp54i94hx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xco9fqbta"/><line x1="12" x2="12" y1="18.5" y2="3"/><path class="pp54i94hx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:step-out"} {...others} />);
}

export default Component;
