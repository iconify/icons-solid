import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/zttl0fbjv.css';
import '../../css/c/cunyitbme.css';
import '../../css/g/g2xclxbug.css';
import '../../css/v/voabhnyni.css';
import '../../css/n/n2tobrbou.css';
import '../../css/r/r0txhh_8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco zttl0fbjv"/><path class="cunyitbme wm-deco"/><path class="g2xclxbug wm-deco"/><path class="voabhnyni wm-k"/><path class="n2tobrbou wm-a"/><path class="r0txhh_8k wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cable-car-blueprint"} {...others} />);
}

export default Component;
