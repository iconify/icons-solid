import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h6cat9sod.css';
import '../../css/d/dkjkxe2as.css';
import '../../css/j/jaz2nd6mj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h6cat9sod"/><path class="dkjkxe2as"/><path class="jaz2nd6mj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick-2-bulk"} {...others} />);
}

export default Component;
