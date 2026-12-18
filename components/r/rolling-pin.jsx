import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cpxbxhpwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cpxbxhpwx"/><line x1="17.32" x2="20.6" y1="8.27" y2="5.98"/><line x1="6.68" x2="3.4" y1="15.73" y2="18.02"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rolling-pin"} {...others} />);
}

export default Component;
