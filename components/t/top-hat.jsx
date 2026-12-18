import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vyccugbkl.css';
import '../../css/g/g7dnpyb2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vyccugbkl"/><line x1="7.5" x2="16.5" y1="12.5" y2="12.5"/><path class="g7dnpyb2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:top-hat"} {...others} />);
}

export default Component;
