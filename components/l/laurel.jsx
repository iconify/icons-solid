import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbql7ab7x.css';
import '../../css/g/giufdvbtp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tbql7ab7x"/><path class="giufdvbtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:laurel"} {...others} />);
}

export default Component;
