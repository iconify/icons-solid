import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y0bn6cb7u.css';
import '../../css/l/l0pz_stvy.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/n/nz36efb2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="y0bn6cb7u"/><path class="l0pz_stvy"/><path class="tgic7sbbo"/><path class="nz36efb2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-up"} {...others} />);
}

export default Component;
