import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vppow9zyz.css';
import '../../css/t/t__sm6qhg.css';
import '../../css/v/v4rjr4bwz.css';
import '../../css/z/zsy6mrl8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="vppow9zyz wm-shadow"/><path class="t__sm6qhg wm-shadow"/><path class="v4rjr4bwz"/><path class="zsy6mrl8z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lamp-floor"} {...others} />);
}

export default Component;
