import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yrpjgrm6e.css';
import '../../css/a/a1es5ibop.css';
import '../../css/i/iep9dj47r.css';
import '../../css/b/brxuk_bcb.css';
import '../../css/b/b95xy4njo.css';
import '../../css/x/xmn4ncczq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yrpjgrm6e"/><path class="a1es5ibop"/><path class="iep9dj47r"/><path class="brxuk_bcb"/><path class="b95xy4njo"/><path class="xmn4ncczq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-4-outline"} {...others} />);
}

export default Component;
