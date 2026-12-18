import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h9lkt071g.css';
import '../../css/b/bytg3vb3w.css';
import '../../css/x/x1lb_k7cf.css';
import '../../css/r/r9_56fjdf.css';
import '../../css/b/bh4_i81cm.css';
import '../../css/r/r6ri6-b7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h9lkt071g"/><path class="bytg3vb3w"/><path class="x1lb_k7cf"/><path class="r9_56fjdf"/><path class="bh4_i81cm"/><path class="r6ri6-b7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip-vertical"} {...others} />);
}

export default Component;
