import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pi9xfjbju.css';
import '../../css/b/bhft51b0j.css';
import '../../css/k/k25kx2uvd.css';
import '../../css/x/xlfplukwe.css';
import '../../css/g/gd_mfgb8t.css';
import '../../css/t/tbpfyfb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pi9xfjbju"/><path class="bhft51b0j"/><path class="k25kx2uvd"/><path class="xlfplukwe"/><path class="gd_mfgb8t"/><path class="tbpfyfb6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:currency-filled"} {...others} />);
}

export default Component;
