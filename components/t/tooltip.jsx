import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f31qg_brj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f31qg_brj"/><line x1="7" x2="17" y1="10.5" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tooltip"} {...others} />);
}

export default Component;
