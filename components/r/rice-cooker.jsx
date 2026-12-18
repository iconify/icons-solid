import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r6qh3_bkl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r6qh3_bkl"/><line x1="9.5" x2="14.5" y1="15.75" y2="15.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rice-cooker"} {...others} />);
}

export default Component;
