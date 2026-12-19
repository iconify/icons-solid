import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jv2gttp3m.css';
import '../../css/w/w37lwcbqi.css';
import '../../css/a/ajyk1hbri.css';
import '../../css/t/tjs3kwbaq.css';
import '../../css/j/jggsun9-z.css';
import '../../css/f/fc-nvrsdu.css';
import '../../css/x/xk9sz7btg.css';
import '../../css/n/n2h_2zniv.css';
import '../../css/m/m6t2vib8b.css';
import '../../css/l/lbyjh2aib.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="cuyn6tgcc"><path class="jv2gttp3m"/><path class="w37lwcbqi"/><path class="ajyk1hbri"/><path class="tjs3kwbaq"/><path class="jggsun9-z"/><path class="fc-nvrsdu"/><path class="xk9sz7btg"/><path class="n2h_2zniv"/><path class="m6t2vib8b"/><path class="lbyjh2aib"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-edit-bold"} {...others} />);
}

export default Component;
