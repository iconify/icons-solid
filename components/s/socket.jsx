import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy1k05bum.css';
import '../../css/d/do9qnkb5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zy1k05bum"/><path class="do9qnkb5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:socket"} {...others} />);
}

export default Component;
