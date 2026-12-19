import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/r/rh5yzq18t.css';
import '../../css/u/u3t0n0bom.css';
import '../../css/p/p-mb02brc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="rh5yzq18t"/><path class="u3t0n0bom"/><path class="p-mb02brc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-time-outline"} {...others} />);
}

export default Component;
