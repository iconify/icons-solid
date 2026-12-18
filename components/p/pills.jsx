import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i7d6-cb6b.css';
import '../../css/n/n8x4ifb9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i7d6-cb6b"/><line x1="4.46" x2="11.54" y1="19.04" y2="11.96"/><path class="n8x4ifb9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pills"} {...others} />);
}

export default Component;
