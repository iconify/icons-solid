import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1po_lbkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b1po_lbkt"/><line x1="6.25" x2="17.75" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:less-than-equal"} {...others} />);
}

export default Component;
