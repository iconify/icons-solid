import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qcann4bkn.css';
import '../../css/n/n1cufknev.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/r/ripug-bop.css';
import '../../css/a/a72-vcbbk.css';
import '../../css/u/uy9x_eb7x.css';
import '../../css/v/v2dzgoy5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="qcann4bkn wm-deco"/><path class="n1cufknev wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="ripug-bop wm-k"/><path class="a72-vcbbk wm-a"/><path class="uy9x_eb7x wm-s"/><path class="v2dzgoy5e wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lighthouse-blueprint"} {...others} />);
}

export default Component;
