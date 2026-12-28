import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w3qyotkzp.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/r/r38kscbse.css';
import '../../css/l/ls420-bay.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="w3qyotkzp"/><path class="dwdj3_b_r"/><path class="r38kscbse"/><path class="ls420-bay"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ae-4x3"} {...others} />);
}

export default Component;
