import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iy0cyac9x.css';
import '../../css/x/xlm__27-b.css';
import '../../css/p/pb09u_b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iy0cyac9x"/><path class="xlm__27-b"/><path class="pb09u_b5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-2-broken"} {...others} />);
}

export default Component;
