import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uczuge8pi.css';
import '../../css/w/wyhoi_kot.css';
import '../../css/n/nsuhk0l0h.css';
import '../../css/d/d1diqbczz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="uczuge8pi wm-deco"/><path class="wm-deco wyhoi_kot"/><path class="nsuhk0l0h wm-k"/><path class="d1diqbczz wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-zero-blueprint"} {...others} />);
}

export default Component;
