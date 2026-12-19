import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d0ohkbclj.css';
import '../../css/u/u3q2kh1ju.css';
import '../../css/j/jor5h9buy.css';
import '../../css/t/ty3_atb4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d0ohkbclj"/><path class="u3q2kh1ju"/></g><path class="jor5h9buy"/><path class="ty3_atb4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-duotone"} {...others} />);
}

export default Component;
