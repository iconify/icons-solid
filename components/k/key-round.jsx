import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zojgl-b0e.css';
import '../../css/j/j8wpbbcvn.css';
import '../../css/m/mb_4ttbto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zojgl-b0e"/><path class="j8wpbbcvn"/><path class="mb_4ttbto"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:key-round"} {...others} />);
}

export default Component;
