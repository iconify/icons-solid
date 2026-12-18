import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xry2zib0k.css';
import '../../css/d/dhn77w04o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xry2zib0k"/><path class="dhn77w04o"/><line x1="10.5" x2="13.5" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:prompt-library"} {...others} />);
}

export default Component;
