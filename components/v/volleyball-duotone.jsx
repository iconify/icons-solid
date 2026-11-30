import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/r/rwi4l1b5m.css';
import '../../css/c/cxv-vhb0r.css';
import '../../css/e/e4560wb-k.css';
import '../../css/z/zgw7_xxmk.css';
import '../../css/z/zpma5fbej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="rwi4l1b5m"/><path class="cxv-vhb0r"/><path class="e4560wb-k"/><path class="zgw7_xxmk"/><path class="zpma5fbej"/><path class="n1xnc4fyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:volleyball-duotone"} {...others} />);
}

export default Component;
