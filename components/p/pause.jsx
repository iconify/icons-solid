import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0cwsgbbf.css';
import '../../css/l/llf5u8iug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i0cwsgbbf"/><path class="llf5u8iug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pause"} {...others} />);
}

export default Component;
