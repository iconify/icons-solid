import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wxyo6y4dz.css';
import '../../css/v/v7vqb1wyq.css';
import '../../css/r/r0sxcbb7o.css';
import '../../css/m/m2mpwg9wv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wxyo6y4dz"/><path class="v7vqb1wyq"/><path class="r0sxcbb7o"/><path class="m2mpwg9wv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-2-school-learning-bulk"} {...others} />);
}

export default Component;
