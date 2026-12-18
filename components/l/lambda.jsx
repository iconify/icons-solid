import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mm2a4rbhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mm2a4rbhf"/><line x1="12.81" x2="6.25" y1="11.25" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lambda"} {...others} />);
}

export default Component;
