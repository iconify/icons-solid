import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/csy1yy6lh.css';
import '../../css/k/k9i0egbcq.css';
import '../../css/i/ir-aenbtf.css';
import '../../css/u/u6cvoubtu.css';
import '../../css/z/z312lzb-c.css';
import '../../css/l/luaj1hb6z.css';
import '../../css/j/j4tf68bfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="csy1yy6lh"/><path class="k9i0egbcq"/><path class="ir-aenbtf"/><path class="u6cvoubtu"/><path class="z312lzb-c"/><path class="luaj1hb6z"/><path class="j4tf68bfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-edit-outline"} {...others} />);
}

export default Component;
