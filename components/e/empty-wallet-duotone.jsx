import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tcws3kbeu.css';
import '../../css/s/sld7pybop.css';
import '../../css/l/lblxk3kne.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/t/t7dtlrbaz.css';
import '../../css/y/y6ii7sbjd.css';
import '../../css/x/xm_9lfgdz.css';
import '../../css/s/st_hfrbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tcws3kbeu"/><path class="sld7pybop"/><path class="lblxk3kne"/><path class="o0_jbabtw"/></g><path class="t7dtlrbaz"/><path class="y6ii7sbjd"/><path class="xm_9lfgdz"/><path class="st_hfrbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-duotone"} {...others} />);
}

export default Component;
