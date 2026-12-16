import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/p/pyyeknbis.css';
import '../../css/z/zwwoaxgmi.css';
import '../../css/l/l00otmbzz.css';
import '../../css/b/b2pxdkbfo.css';
import '../../css/o/o4_x6ebwp.css';
import '../../css/t/tdqx9ubjv.css';
import '../../css/h/h0kdi_frr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="pyyeknbis wm-deco"/><path class="wm-deco zwwoaxgmi"/><path class="l00otmbzz wm-deco"/><path class="b2pxdkbfo wm-k"/><path class="o4_x6ebwp wm-a"/><path class="tdqx9ubjv wm-s"/><path class="h0kdi_frr wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:whale-blueprint"} {...others} />);
}

export default Component;
