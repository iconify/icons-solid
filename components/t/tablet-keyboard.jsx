import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjeii0bun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hjeii0bun"/><line x1="8.5" x2="15.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tablet-keyboard"} {...others} />);
}

export default Component;
