import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uq1opxbik.css';
import '../../css/o/o_ju5zbmo.css';
import '../../css/x/xqdf08b9n.css';
import '../../css/p/p4q-q9xrd.css';
import '../../css/p/pr2ah-bhe.css';
import '../../css/e/el3xd7brk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uq1opxbik"/><path class="o_ju5zbmo"/><path class="xqdf08b9n"/><path class="p4q-q9xrd"/><path class="pr2ah-bhe"/><path class="el3xd7brk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrows-broken"} {...others} />);
}

export default Component;
