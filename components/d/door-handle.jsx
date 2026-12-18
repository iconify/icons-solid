import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7rj4dmbp.css';
import '../../css/d/didspebvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="z7rj4dmbp"/><path class="didspebvs"/><line x1="7.5" x2="7.5" y1="14.75" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:door-handle"} {...others} />);
}

export default Component;
