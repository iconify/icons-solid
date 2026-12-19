import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bu3-wkzac.css';
import '../../css/p/pb_gkvb_t.css';
import '../../css/u/uu3rn7z2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bu3-wkzac"/><path class="pb_gkvb_t"/><path class="uu3rn7z2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:colorfilter-bulk"} {...others} />);
}

export default Component;
