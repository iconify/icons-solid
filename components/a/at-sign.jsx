import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zufhtjckp.css';
import '../../css/z/zuaxjvb6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zufhtjckp"/><path class="zuaxjvb6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:at-sign"} {...others} />);
}

export default Component;
