import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o9e1v-byc.css';
import '../../css/a/a2s4wab1x.css';
import '../../css/n/n8e74ibbd.css';
import '../../css/u/u8smx-bwj.css';
import '../../css/b/bya2orbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o9e1v-byc wm-k"/><ellipse class="a2s4wab1x wm-k"/><path class="n8e74ibbd"/><path class="u8smx-bwj wm-a"/><path class="bya2orbdi wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:firecracker"} {...others} />);
}

export default Component;
