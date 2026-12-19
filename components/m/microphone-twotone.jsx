import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvw1a-bho.css';
import '../../css/u/uk2yerbzl.css';
import '../../css/u/u1pb0e51y.css';
import '../../css/d/d47-yjhba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvw1a-bho"/><path class="uk2yerbzl"/><path class="u1pb0e51y"/><path class="d47-yjhba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-twotone"} {...others} />);
}

export default Component;
