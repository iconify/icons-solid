import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dfejlwb1j.css';
import '../../css/b/bval5vn0a.css';
import '../../css/v/vhwjgtp8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dfejlwb1j"/><path class="bval5vn0a"/><path class="vhwjgtp8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crown-2-bulk"} {...others} />);
}

export default Component;
