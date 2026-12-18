import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mid7zccim.css';
import '../../css/v/vcu02ibun.css';
import '../../css/e/e6d13mbxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mid7zccim"/><circle class="vcu02ibun"/><path class="e6d13mbxy"/><line x1="11.5" x2="20.75" y1="20.25" y2="18.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:kitesurfing"} {...others} />);
}

export default Component;
