import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6xigzfpk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j6xigzfpk"/><line x1="5" x2="12" y1="21.25" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-moon-wind"} {...others} />);
}

export default Component;
