import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jzc7xyboi.css';
import '../../css/a/abnkn912c.css';
import '../../css/p/p871-uwix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jzc7xyboi"/><path class="abnkn912c"/><line x1="10.5" x2="10.5" y1="13.5" y2="21"/><path class="p871-uwix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-model"} {...others} />);
}

export default Component;
