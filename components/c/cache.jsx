import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/up854cahs.css';
import '../../css/t/t4yv9_bez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="up854cahs"/><path class="t4yv9_bez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cache"} {...others} />);
}

export default Component;
