import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/alnl31b_k.css';
import '../../css/i/irh1k2bwn.css';
import '../../css/h/hfs--cnxd.css';
import '../../css/u/uev_wgf2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="alnl31b_k"/><path class="irh1k2bwn"/><line x1="10.5" x2="13.5" y1="16" y2="16"/><circle class="hfs--cnxd"/><circle class="uev_wgf2k"/><line x1="4" x2="12" y1="8.5" y2="8.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vintage-car"} {...others} />);
}

export default Component;
