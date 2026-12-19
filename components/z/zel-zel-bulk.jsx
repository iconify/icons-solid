import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/w/w9083acmc.css';
import '../../css/s/ss3vzeb9l.css';
import '../../css/x/x6i9t0b1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="w9083acmc"/><path class="ss3vzeb9l"/><path class="x6i9t0b1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zel-zel-bulk"} {...others} />);
}

export default Component;
