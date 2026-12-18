import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b8svtowiy.css';
import '../../css/w/wm1hjgd4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b8svtowiy"/><line x1="5.5" x2="12.5" y1="15" y2="15"/><line x1="18.5" x2="18.5" y1="13" y2="4.5"/><path class="wm1hjgd4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:font-size-increase"} {...others} />);
}

export default Component;
