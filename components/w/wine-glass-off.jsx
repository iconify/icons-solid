import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebt-ah0yg.css';
import '../../css/k/k4x9xzbks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ebt-ah0yg"/><line x1="8" x2="16" y1="20.75" y2="20.75"/><path class="k4x9xzbks"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wine-glass-off"} {...others} />);
}

export default Component;
