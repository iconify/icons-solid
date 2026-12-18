import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s8ryg-6gb.css';
import '../../css/r/regqetxde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s8ryg-6gb"/><rect class="regqetxde"/><line x1="18.5" x2="14.5" y1="16.75" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:phone-stand"} {...others} />);
}

export default Component;
