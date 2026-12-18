import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w76mgdc7j.css';
import '../../css/p/pbt26qb2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="w76mgdc7j"/><line x1="8.5" x2="15.5" y1="7" y2="7"/><line x1="8.5" x2="15.5" y1="10" y2="10"/><path class="pbt26qb2d"/><line x1="12" x2="12" y1="17" y2="21"/><line x1="8" x2="16" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:studio-microphone"} {...others} />);
}

export default Component;
