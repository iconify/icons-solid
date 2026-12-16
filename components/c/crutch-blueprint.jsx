import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lh7kn7bkc.css';
import '../../css/e/e1c43v1yu.css';
import '../../css/i/i4auybbai.css';
import '../../css/w/wkkclytou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="lh7kn7bkc wm-deco"/><path class="e1c43v1yu wm-deco"/><path class="i4auybbai wm-deco"/><path class="wkkclytou wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:crutch-blueprint"} {...others} />);
}

export default Component;
