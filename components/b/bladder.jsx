import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/intt4t6wt.css';
import '../../css/j/jauss5b3v.css';
import '../../css/k/k7tnsacjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="intt4t6wt"/><path class="jauss5b3v"/><line x1="12" x2="12" y1="17.5" y2="21"/><path class="k7tnsacjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bladder"} {...others} />);
}

export default Component;
