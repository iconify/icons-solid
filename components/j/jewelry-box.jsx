import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdgd1cbra.css';
import '../../css/i/ibeu5lbrb.css';
import '../../css/q/qdtlovbab.css';
import '../../css/a/ar6c47b9l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fdgd1cbra"/><rect class="ibeu5lbrb"/><path class="qdtlovbab"/><circle class="ar6c47b9l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jewelry-box"} {...others} />);
}

export default Component;
