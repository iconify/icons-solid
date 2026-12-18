import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zepimbbqf.css';
import '../../css/i/i6y1hnwpa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zepimbbqf"/><path class="i6y1hnwpa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:viking"} {...others} />);
}

export default Component;
