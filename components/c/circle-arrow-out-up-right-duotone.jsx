import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nnv2grm4r.css';
import '../../css/p/pb81u0kgl.css';
import '../../css/m/mftpfxuvs.css';
import '../../css/j/jm-26ebop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nnv2grm4r"/><path class="pb81u0kgl"/><path class="mftpfxuvs"/><path class="jm-26ebop"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-arrow-out-up-right-duotone"} {...others} />);
}

export default Component;
