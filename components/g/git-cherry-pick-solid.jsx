import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o3tkexboj.css';
import '../../css/q/q-4_wdsnq.css';
import '../../css/e/e3b195biw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o3tkexboj wm-k"/><path class="q-4_wdsnq wm-a"/><path class="e3b195biw wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:git-cherry-pick-solid"} {...others} />);
}

export default Component;
