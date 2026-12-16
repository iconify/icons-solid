import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/x45kztbqs.css';
import '../../css/s/st7okebez.css';
import '../../css/l/l93teqj3m.css';
import '../../css/f/fqlosmtte.css';
import '../../css/w/w6u9pybsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco x45kztbqs"/><path class="st7okebez wm-deco"/><path class="l93teqj3m wm-deco"/><path class="fqlosmtte"/><path class="w6u9pybsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-grab-blueprint"} {...others} />);
}

export default Component;
