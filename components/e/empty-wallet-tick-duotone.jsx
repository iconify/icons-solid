import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a--_voutt.css';
import '../../css/k/kb8qjsbvt.css';
import '../../css/h/h4v2tnb-c.css';
import '../../css/l/lblxk3kne.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/x/xzz7g0b8h.css';
import '../../css/y/y6ii7sbjd.css';
import '../../css/x/xm_9lfgdz.css';
import '../../css/s/st_hfrbvr.css';
import '../../css/s/sygutzbar.css';
import '../../css/r/rsa9-d14r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a--_voutt"/><path class="kb8qjsbvt"/><path class="h4v2tnb-c"/><path class="lblxk3kne"/><path class="o0_jbabtw"/></g><path class="xzz7g0b8h"/><path class="y6ii7sbjd"/><path class="xm_9lfgdz"/><path class="st_hfrbvr"/><path class="sygutzbar"/><path class="rsa9-d14r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-tick-duotone"} {...others} />);
}

export default Component;
