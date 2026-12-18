import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wi7d1t85f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wi7d1t85f"/><line x1="7.23" x2="16.77" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:font-sans"} {...others} />);
}

export default Component;
