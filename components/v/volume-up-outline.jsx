import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cqb-y0bng.css';
import '../../css/z/z5fk0dbuu.css';
import '../../css/w/wadsquexm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cqb-y0bng"/><path class="z5fk0dbuu"/><path class="wadsquexm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-up-outline"} {...others} />);
}

export default Component;
