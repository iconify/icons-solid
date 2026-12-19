import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/p/pb9cp4quk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="pb9cp4quk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-circle"} {...others} />);
}

export default Component;
