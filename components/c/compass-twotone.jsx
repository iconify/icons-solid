import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/a/a77icacag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dlkt7j5jj"/><path class="a77icacag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:compass-twotone"} {...others} />);
}

export default Component;
