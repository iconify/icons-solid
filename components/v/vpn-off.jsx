import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fu6ed_sun.css';
import '../../css/v/v7zl46bjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fu6ed_sun"/><path class="v7zl46bjw"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vpn-off"} {...others} />);
}

export default Component;
