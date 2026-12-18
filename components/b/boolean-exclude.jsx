import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye2x0gbth.css';
import '../../css/f/fi6kecb6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ye2x0gbth"/><rect class="fi6kecb6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boolean-exclude"} {...others} />);
}

export default Component;
