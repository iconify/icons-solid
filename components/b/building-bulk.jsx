import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/urjscyb9s.css';
import '../../css/e/e1m3h0b3s.css';
import '../../css/d/dy2sgccya.css';
import '../../css/g/gat_zob2w.css';
import '../../css/i/ik8melbls.css';
import '../../css/u/uj_igkqjo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="urjscyb9s"/><path class="e1m3h0b3s"/><path class="dy2sgccya"/><path class="gat_zob2w"/><path class="ik8melbls"/><path class="uj_igkqjo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-bulk"} {...others} />);
}

export default Component;
