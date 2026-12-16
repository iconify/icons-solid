import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/v54ohqirt.css';
import '../../css/i/i1k5qgb4u.css';
import '../../css/h/hellh__bn.css';
import '../../css/z/zi0dw7bry.css';
import '../../css/g/g1---ctng.css';
import '../../css/q/qxa0g7_pq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="v54ohqirt wm-deco"/><path class="i1k5qgb4u wm-deco"/><path class="hellh__bn wm-deco"/><path class="wm-k zi0dw7bry"/><path class="g1---ctng wm-a"/><path class="qxa0g7_pq wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chili-blueprint"} {...others} />);
}

export default Component;
