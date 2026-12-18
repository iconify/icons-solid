import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ry14yfbmt.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ry14yfbmt"/><line x1="4.2" x2="10.8" y1="15" y2="15"/><path class="s9d8c4bsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:typeface-plus"} {...others} />);
}

export default Component;
