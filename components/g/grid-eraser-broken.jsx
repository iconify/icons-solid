import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/w/we0h7cbmj.css';
import '../../css/e/etqvhyn9f.css';
import '../../css/u/us0nin87u.css';
import '../../css/c/ckohkwpgj.css';
import '../../css/s/szb355bfk.css';
import '../../css/b/bms64rd9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rdky6acza"/><path class="we0h7cbmj"/><path class="etqvhyn9f"/><path class="us0nin87u"/><path class="ckohkwpgj"/><path class="szb355bfk"/><path class="bms64rd9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-eraser-broken"} {...others} />);
}

export default Component;
