import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/el9r6qi5h.css';
import '../../css/t/t90dy08ro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="el9r6qi5h"/><rect class="t90dy08ro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:step-back"} {...others} />);
}

export default Component;
