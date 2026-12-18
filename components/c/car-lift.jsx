import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cl101sb4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.75" x2="3.75" y1="4" y2="20.5"/><line x1="20.25" x2="20.25" y1="4" y2="20.5"/><line x1="3.75" x2="20.25" y1="20.5" y2="20.5"/><path class="cl101sb4b"/><line x1="3.75" x2="9.5" y1="14.5" y2="14.5"/><line x1="14.5" x2="20.25" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-lift"} {...others} />);
}

export default Component;
