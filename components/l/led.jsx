import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sbfek9byd.css';
import '../../css/f/frgltzb-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sbfek9byd"/><line x1="6" x2="18" y1="13" y2="13"/><line x1="10" x2="10" y1="13" y2="21"/><line x1="14" x2="14" y1="13" y2="18.5"/><path class="frgltzb-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:led"} {...others} />);
}

export default Component;
