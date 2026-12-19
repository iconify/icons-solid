import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dojyo1bai.css';
import '../../css/x/xl5pissig.css';
import '../../css/i/i3f1bqb8n.css';
import '../../css/x/x1pkjhb-t.css';
import '../../css/o/ob0vof4lc.css';
import '../../css/t/tcv-50b8n.css';
import '../../css/i/il7ypfb6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dojyo1bai"/><path class="xl5pissig"/><path class="i3f1bqb8n"/><path class="x1pkjhb-t"/><path class="ob0vof4lc"/><path class="tcv-50b8n"/><path class="il7ypfb6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:designtools-outline"} {...others} />);
}

export default Component;
