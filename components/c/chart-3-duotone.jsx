import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zg0w87blo.css';
import '../../css/y/ydts8eb_t.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/a/aixssybsy.css';
import '../../css/g/g6bc60b3l.css';
import '../../css/s/srgn2pbsz.css';
import '../../css/k/kfwgmnojw.css';
import '../../css/w/w-vh2kbbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zg0w87blo"/><path class="ydts8eb_t"/><path class="lzwnn5fmy"/><path class="aixssybsy"/></g><path class="g6bc60b3l"/><path class="srgn2pbsz"/><path class="kfwgmnojw"/><path class="w-vh2kbbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-3-duotone"} {...others} />);
}

export default Component;
