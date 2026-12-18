import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypz5q_0_w.css';
import '../../css/u/uv9jxqyic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ypz5q_0_w"/><path class="uv9jxqyic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hanger"} {...others} />);
}

export default Component;
