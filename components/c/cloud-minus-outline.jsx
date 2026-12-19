import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t7bineb9g.css';
import '../../css/e/eskgzeewy.css';
import '../../css/w/w3_l5b5dt.css';
import '../../css/j/jwbzipj2t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t7bineb9g"/><path class="eskgzeewy"/><path class="w3_l5b5dt"/><path class="jwbzipj2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-minus-outline"} {...others} />);
}

export default Component;
