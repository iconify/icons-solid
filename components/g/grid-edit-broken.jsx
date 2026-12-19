import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/w/we0h7cbmj.css';
import '../../css/e/etqvhyn9f.css';
import '../../css/u/us0nin87u.css';
import '../../css/c/ckohkwpgj.css';
import '../../css/j/j_dt8cb4f.css';
import '../../css/j/jt_kpgb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rdky6acza"/><path class="we0h7cbmj"/><path class="etqvhyn9f"/><path class="us0nin87u"/><path class="ckohkwpgj"/><path class="j_dt8cb4f"/><path class="jt_kpgb9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-edit-broken"} {...others} />);
}

export default Component;
