import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tbpnuepef.css';
import '../../css/j/jodsmsb1q.css';
import '../../css/k/kxicxtybe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tbpnuepef"/><path class="jodsmsb1q"/><path class="kxicxtybe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-mobbile-bulk"} {...others} />);
}

export default Component;
