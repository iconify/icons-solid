import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l907pxb2w.css';
import '../../css/o/o34m2rqap.css';
import '../../css/g/g5uaad0ks.css';
import '../../css/e/e55wjbrbq.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l907pxb2w"/><path class="o34m2rqap"/><path class="g5uaad0ks"/><path class="e55wjbrbq"/><path class="cir84wb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-slash-outline"} {...others} />);
}

export default Component;
