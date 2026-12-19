import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l__5p_b8i.css';
import '../../css/j/j5535tb8b.css';
import '../../css/r/rj4adxb9v.css';
import '../../css/c/c0dc5t58l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l__5p_b8i"/><path class="j5535tb8b"/><path class="rj4adxb9v"/><path class="c0dc5t58l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-inbox"} {...others} />);
}

export default Component;
