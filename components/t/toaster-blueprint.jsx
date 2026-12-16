import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/t7_hsoqpk.css';
import '../../css/i/i8dbfseaz.css';
import '../../css/q/qmauy_88m.css';
import '../../css/l/l9osf7bkp.css';
import '../../css/b/berq50b4u.css';
import '../../css/r/r1ci51bse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="t7_hsoqpk wm-deco"/><path class="i8dbfseaz wm-deco"/><path class="qmauy_88m wm-deco"/><path class="l9osf7bkp wm-k"/><path class="berq50b4u wm-a"/><path class="r1ci51bse wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toaster-blueprint"} {...others} />);
}

export default Component;
