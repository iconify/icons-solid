import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nt23p0gzk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nt23p0gzk"/><line x1="3.5" x2="20.5" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:signature"} {...others} />);
}

export default Component;
