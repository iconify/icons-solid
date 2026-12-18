import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v5tvawbfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v5tvawbfb"/><line x1="8" x2="16" y1="20.25" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:number-1"} {...others} />);
}

export default Component;
