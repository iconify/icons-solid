import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y0u-7w8he.css';
import '../../css/z/z9kbrqiwg.css';
import '../../css/h/hng3n8j_j.css';
import '../../css/a/aadd_trsg.css';
import '../../css/b/bh1dk-bal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow y0u-7w8he"/><path class="wm-shadow z9kbrqiwg"/><path class="hng3n8j_j"/><path class="aadd_trsg"/><path class="bh1dk-bal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:violin"} {...others} />);
}

export default Component;
