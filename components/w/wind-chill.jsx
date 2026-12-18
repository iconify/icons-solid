import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/emkd6ebry.css';
import '../../css/h/hw2-hcr8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="emkd6ebry"/><line x1="7" x2="7" y1="12.5" y2="17.25"/><path class="hw2-hcr8w"/><line x1="12.5" x2="14.5" y1="16.75" y2="16.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wind-chill"} {...others} />);
}

export default Component;
