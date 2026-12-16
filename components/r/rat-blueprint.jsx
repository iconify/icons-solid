import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/rnniw8bis.css';
import '../../css/g/gjqhd6bnc.css';
import '../../css/s/sj5g-qbfa.css';
import '../../css/c/czyxzvp_v.css';
import '../../css/i/ijahflwjp.css';
import '../../css/c/csqjr2bgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="rnniw8bis wm-deco"/><path class="gjqhd6bnc wm-deco"/><path class="sj5g-qbfa wm-deco"/><path class="czyxzvp_v wm-k"/><path class="ijahflwjp wm-a"/><path class="csqjr2bgx wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rat-blueprint"} {...others} />);
}

export default Component;
