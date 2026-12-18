import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8s9z_5_k.css';
import '../../css/i/iyts3fg-w.css';
import '../../css/a/amikhwwwg.css';
import '../../css/i/i1lh0vo7p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u8s9z_5_k"/><path class="iyts3fg-w"/><path class="amikhwwwg"/><path class="i1lh0vo7p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:fridge"} {...others} />);
}

export default Component;
