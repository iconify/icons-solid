import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/btqpdoi5c.css';
import '../../css/q/qrchfpu3t.css';
import '../../css/t/tssmb_x-l.css';
import '../../css/p/pb2e5t4yj.css';
import '../../css/e/eavsn4baz.css';
import '../../css/m/mqpfxfbmj.css';
import '../../css/d/d3il8lj7e.css';
import '../../css/p/pgf7k4u2u.css';
import '../../css/g/gvnyzwdwu.css';
import '../../css/d/d9yhyvb7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="btqpdoi5c wm-shadow"/><path class="qrchfpu3t wm-shadow"/><path class="tssmb_x-l"/><path class="pb2e5t4yj"/><path class="eavsn4baz"/><path class="mqpfxfbmj"/><path class="d3il8lj7e"/><path class="pgf7k4u2u wm-shine"/><path class="gvnyzwdwu wm-shine"/><path class="d9yhyvb7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:text-quote"} {...others} />);
}

export default Component;
