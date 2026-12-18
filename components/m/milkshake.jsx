import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3m287-0a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3m287-0a"/><line x1="15.25" x2="17.5" y1="6.25" y2="2.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:milkshake"} {...others} />);
}

export default Component;
