import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kjf0vtblz.css';
import '../../css/g/gfhxmltth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kjf0vtblz"/><line x1="6" x2="10" y1="9" y2="9"/><path class="gfhxmltth"/><line x1="4.5" x2="15" y1="17.25" y2="17.25"/><line x1="4.5" x2="11" y1="20.75" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:select-input"} {...others} />);
}

export default Component;
