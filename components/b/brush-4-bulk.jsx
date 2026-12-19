import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jrx2_4b2i.css';
import '../../css/d/dbw84h7td.css';
import '../../css/e/eopq_ob-b.css';
import '../../css/x/x2exxgw8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jrx2_4b2i"/><path class="dbw84h7td"/><path class="eopq_ob-b"/><path class="x2exxgw8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-4-bulk"} {...others} />);
}

export default Component;
