import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/auw-4hbir.css';
import '../../css/s/s6jyzmbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="auw-4hbir"/><path class="s6jyzmbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discover-twotone"} {...others} />);
}

export default Component;
