import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/do6k9525e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="do6k9525e"/><line x1="3.5" x2="13.5" y1="20.5" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:leaf"} {...others} />);
}

export default Component;
