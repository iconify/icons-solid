import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/eqv3cfbbf.css';
import '../../css/q/q01io_0oy.css';
import '../../css/q/qigeavcpi.css';
import '../../css/z/zez-9cbbw.css';
import '../../css/t/tx5w_7_ts.css';
import '../../css/t/tu369ubjk.css';
import '../../css/m/m0ntq5kuc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="eqv3cfbbf"/><path class="q01io_0oy"/><path class="qigeavcpi"/></g><path class="zez-9cbbw"/><path class="tx5w_7_ts"/><path class="tu369ubjk"/><path class="m0ntq5kuc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-close-duotone"} {...others} />);
}

export default Component;
