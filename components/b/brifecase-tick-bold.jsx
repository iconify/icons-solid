import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h5y681grg.css';
import '../../css/k/k1-r6wpkh.css';
import '../../css/x/xhlexxb8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h5y681grg"/><path class="k1-r6wpkh"/><path class="xhlexxb8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-tick-bold"} {...others} />);
}

export default Component;
