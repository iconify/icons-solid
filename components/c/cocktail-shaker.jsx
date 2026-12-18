import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hx9s86n4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hx9s86n4v"/><line x1="10.5" x2="13.5" y1="5" y2="5"/><line x1="7.25" x2="16.75" y1="10.25" y2="10.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cocktail-shaker"} {...others} />);
}

export default Component;
