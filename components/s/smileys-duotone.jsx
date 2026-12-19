import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f-_wttb0b.css';
import '../../css/c/cyvhbz26k.css';
import '../../css/d/dkv80ia7a.css';
import '../../css/q/qy8_x3bqh.css';
import '../../css/b/bb2o7pbdt.css';
import '../../css/o/ojde7ib_q.css';
import '../../css/h/hn2-ib1dz.css';
import '../../css/x/xyrqkx1il.css';
import '../../css/z/zy5ygxbcv.css';
import '../../css/d/dk6xpryhj.css';
import '../../css/l/lda42ebhv.css';
import '../../css/l/l4gl0ub1w.css';
import '../../css/r/rctwb9amt.css';
import '../../css/k/kj--yijxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f-_wttb0b"/><path class="cyvhbz26k"/><path class="dkv80ia7a"/><path class="qy8_x3bqh"/><path class="bb2o7pbdt"/><path class="ojde7ib_q"/></g><path class="hn2-ib1dz"/><path class="xyrqkx1il"/><path class="zy5ygxbcv"/><path class="dk6xpryhj"/><path class="lda42ebhv"/><path class="l4gl0ub1w"/><path class="rctwb9amt"/><path class="kj--yijxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smileys-duotone"} {...others} />);
}

export default Component;
