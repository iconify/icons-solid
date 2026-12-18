import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cs96_tbwf.css';
import '../../css/f/f1pdi0bye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cs96_tbwf"/><path class="f1pdi0bye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jack-o-lantern"} {...others} />);
}

export default Component;
