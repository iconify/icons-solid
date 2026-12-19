import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hn1ccl1xf.css';
import '../../css/b/brbl5dzwz.css';
import '../../css/a/a0kjtdb0h.css';
import '../../css/p/p7rlv97vz.css';
import '../../css/n/nejy2dbuv.css';
import '../../css/b/bgrw2hbss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hn1ccl1xf"/><path class="brbl5dzwz"/><path class="a0kjtdb0h"/><path class="p7rlv97vz"/><path class="nejy2dbuv"/><path class="bgrw2hbss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buildings-2-bulk"} {...others} />);
}

export default Component;
