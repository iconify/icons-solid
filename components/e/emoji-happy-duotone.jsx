import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/z/z9l4subxr.css';
import '../../css/s/s602fgb-s.css';
import '../../css/l/lpidw-bur.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/e/eows3bc3q.css';
import '../../css/w/w-vo0zzyi.css';
import '../../css/w/w9tpodbve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="z9l4subxr"/><path class="s602fgb-s"/><path class="lpidw-bur"/></g><path class="g7faa2bnd"/><path class="eows3bc3q"/><path class="w-vo0zzyi"/><path class="w9tpodbve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-happy-duotone"} {...others} />);
}

export default Component;
