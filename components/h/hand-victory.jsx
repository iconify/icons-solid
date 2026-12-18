import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t03cippdm.css';
import '../../css/l/lu1s54bpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t03cippdm"/><line x1="17.75" x2="17.75" y1="11.5" y2="13.5"/><path class="lu1s54bpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-victory"} {...others} />);
}

export default Component;
