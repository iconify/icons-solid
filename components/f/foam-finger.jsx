import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxus-tpmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bxus-tpmi"/><line x1="6" x2="10" y1="15.25" y2="15.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:foam-finger"} {...others} />);
}

export default Component;
