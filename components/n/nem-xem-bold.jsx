import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p1t6l0-6o.css';
import '../../css/o/o4yl20bjp.css';
import '../../css/j/j-5z02b-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p1t6l0-6o"/><path class="o4yl20bjp"/><path class="j-5z02b-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nem-xem-bold"} {...others} />);
}

export default Component;
