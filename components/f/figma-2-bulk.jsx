import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/t/t1-7jvbwl.css';
import '../../css/e/e0eodijav.css';
import '../../css/e/emqgh6b4y.css';
import '../../css/t/tlnr0vbsa.css';
import '../../css/t/t328g-bwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="t1-7jvbwl"/><path class="e0eodijav"/><path class="emqgh6b4y"/><path class="tlnr0vbsa"/><path class="t328g-bwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-2-bulk"} {...others} />);
}

export default Component;
