import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulrfv05mm.css';
import '../../css/x/xy7lfgbmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ulrfv05mm"/><path class="xy7lfgbmn"/><line x1="4.5" x2="15" y1="20.25" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-bounce"} {...others} />);
}

export default Component;
