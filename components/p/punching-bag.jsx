import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjru5mbwv.css';
import '../../css/t/txo8htozp.css';
import '../../css/m/mgx6xj9mp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="hjru5mbwv"/><path class="txo8htozp"/><rect class="mgx6xj9mp"/><line x1="7" x2="17" y1="11.5" y2="11.5"/><line x1="7" x2="17" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:punching-bag"} {...others} />);
}

export default Component;
