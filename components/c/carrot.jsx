import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bynrauo9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bynrauo9w"/><line x1="7.28" x2="8.7" y1="14.92" y2="16.33"/><line x1="12.05" x2="10.64" y1="14.76" y2="13.35"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:carrot"} {...others} />);
}

export default Component;
