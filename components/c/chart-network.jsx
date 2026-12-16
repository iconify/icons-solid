import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qp38dxbcy.css';
import '../../css/o/o2aui6qyn.css';
import '../../css/l/lnrs5nb-v.css';
import '../../css/h/hemvqqbjn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qp38dxbcy"/><path class="o2aui6qyn wm-k"/><path class="lnrs5nb-v wm-a"/><path class="hemvqqbjn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-network"} {...others} />);
}

export default Component;
