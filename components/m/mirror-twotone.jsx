import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uq0n40bvi.css';
import '../../css/x/xoskd8xzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uq0n40bvi"/><path class="xoskd8xzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirror-twotone"} {...others} />);
}

export default Component;
