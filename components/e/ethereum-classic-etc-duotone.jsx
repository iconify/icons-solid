import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r9a_mponz.css';
import '../../css/h/h6oe47bnc.css';
import '../../css/d/d1n9thrpc.css';
import '../../css/m/mtjderbpj.css';
import '../../css/r/r5-3r-xgg.css';
import '../../css/v/ve7f04fqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r9a_mponz"/><path class="h6oe47bnc"/><path class="d1n9thrpc"/></g><path class="mtjderbpj"/><path class="r5-3r-xgg"/><path class="ve7f04fqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-classic-etc-duotone"} {...others} />);
}

export default Component;
