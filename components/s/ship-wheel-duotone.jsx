import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bhft51b0j.css';
import '../../css/r/rip1ius-a.css';
import '../../css/e/e0rko_f_n.css';
import '../../css/o/ouh19lzkr.css';
import '../../css/o/o7bagzbrh.css';
import '../../css/a/ar22xk7-c.css';
import '../../css/b/bqbs69b1q.css';
import '../../css/z/zqsrjqbnp.css';
import '../../css/m/m7moqfkax.css';
import '../../css/f/fjsfs5brl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bhft51b0j"/><path class="bhft51b0j"/><path class="rip1ius-a"/><path class="e0rko_f_n"/><path class="ouh19lzkr"/><path class="o7bagzbrh"/><path class="ar22xk7-c"/><path class="bqbs69b1q"/><path class="zqsrjqbnp"/><path class="m7moqfkax"/><path class="fjsfs5brl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ship-wheel-duotone"} {...others} />);
}

export default Component;
