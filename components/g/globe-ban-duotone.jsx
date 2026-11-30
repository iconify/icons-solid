import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/amfv9tbro.css';
import '../../css/s/sz7vdrb3d.css';
import '../../css/o/ooe58ebkx.css';
import '../../css/k/k_5hd5bcb.css';
import '../../css/k/k3v8ozbmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="amfv9tbro"/><path class="sz7vdrb3d"/><path class="amfv9tbro"/><path class="ooe58ebkx"/><path class="k_5hd5bcb"/><path class="k3v8ozbmm"/><path class="sz7vdrb3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-ban-duotone"} {...others} />);
}

export default Component;
