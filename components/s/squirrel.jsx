import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zanalab8c.css';
import '../../css/v/vy7h9wbdl.css';
import '../../css/t/txn7-cc7b.css';
import '../../css/q/qu_80jsut.css';
import '../../css/y/y7b2bhbpc.css';
import '../../css/t/t7t-z3lyk.css';
import '../../css/j/jxv40bc9n.css';
import '../../css/v/vl9978bzw.css';
import '../../css/a/aorwugbqs.css';
import '../../css/s/se_k-jmbm.css';
import '../../css/f/f43clkb5m.css';
import '../../css/w/wqiz6jb1l.css';
import '../../css/b/btj_jkdrf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow zanalab8c"/><path class="vy7h9wbdl wm-k"/><path class="txn7-cc7b wm-k"/><path class="qu_80jsut wm-k"/><path class="wm-k y7b2bhbpc"/><path class="t7t-z3lyk wm-k"/><path class="jxv40bc9n wm-shine"/><path class="vl9978bzw wm-k"/><path class="aorwugbqs wm-k"/><path class="se_k-jmbm wm-k"/><path class="f43clkb5m wm-k"/><path class="wm-k wqiz6jb1l"/><path class="btj_jkdrf wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:squirrel"} {...others} />);
}

export default Component;
