import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zydycqr9v.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/k/kh6tu1bzl.css';
import '../../css/f/f051kqbci.css';
import '../../css/h/h3-2nzrnw.css';
import '../../css/x/xzzfc-bmy.css';
import '../../css/x/xuex1vbkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zydycqr9v"/><path class="n4kvwgnll"/><path class="kh6tu1bzl"/></g><path class="f051kqbci"/><path class="h3-2nzrnw"/><path class="xzzfc-bmy"/><path class="xuex1vbkd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-5-duotone"} {...others} />);
}

export default Component;
