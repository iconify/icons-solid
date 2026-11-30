import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eeo633mzp.css';
import '../../css/p/posl6sb9a.css';
import '../../css/q/q8jp5sbvo.css';
import '../../css/l/lbs696vkk.css';
import '../../css/j/jknpt4bpy.css';
import '../../css/n/ndph8ccay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eeo633mzp"/><path class="posl6sb9a"/><path class="q8jp5sbvo"/><path class="lbs696vkk"/><path class="jknpt4bpy"/><path class="ndph8ccay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ev-charger-duotone"} {...others} />);
}

export default Component;
