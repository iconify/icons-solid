import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p-qrwnbnd.css';
import '../../css/v/v-zs6ki2v.css';
import '../../css/j/jcbt3c1kb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p-qrwnbnd"/><path class="v-zs6ki2v"/><path class="jcbt3c1kb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:musicnote-outline"} {...others} />);
}

export default Component;
