import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vbehc1c4q.css';
import '../../css/j/jp8yj82zf.css';
import '../../css/d/dh8u4eiln.css';
import '../../css/a/aq_d89b6q.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="vbehc1c4q"/><path class="jp8yj82zf"/><path class="dh8u4eiln"/><path class="aq_d89b6q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cd-4x3"} {...others} />);
}

export default Component;
