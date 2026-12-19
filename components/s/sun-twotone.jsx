import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ar2r7bb3w.css';
import '../../css/c/cnegpfbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ar2r7bb3w"/><path class="cnegpfbpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sun-twotone"} {...others} />);
}

export default Component;
