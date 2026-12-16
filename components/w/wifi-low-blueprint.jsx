import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/r4275_kup.css';
import '../../css/y/yknhombwv.css';
import '../../css/o/oe0qopjjj.css';
import '../../css/b/bfjykzbtv.css';
import '../../css/j/jcwwa8lfs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="r4275_kup wm-deco"/><path class="wm-deco yknhombwv"/><path class="oe0qopjjj wm-deco"/><path class="bfjykzbtv wm-k"/><path class="jcwwa8lfs wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:wifi-low-blueprint"} {...others} />);
}

export default Component;
