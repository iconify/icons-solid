import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mb4fs0y8j.css';
import '../../css/y/ym7spzjeu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="mb4fs0y8j"/><circle class="ym7spzjeu"/><line x1="7.75" x2="16.25" y1="17.5" y2="17.5"/><line x1="18.5" x2="15.5" y1="17.5" y2="4.5"/><line x1="13.5" x2="17.5" y1="4.5" y2="4.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scooter"} {...others} />);
}

export default Component;
