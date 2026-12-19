import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/i/i6h_i6goy.css';
import '../../css/a/a6292eb_s.css';
import '../../css/a/a0-3j6bru.css';
import '../../css/c/cddfoacna.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="i6h_i6goy"/><path class="a6292eb_s"/><path class="a0-3j6bru"/><path class="cddfoacna"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-circle-2-twotone"} {...others} />);
}

export default Component;
