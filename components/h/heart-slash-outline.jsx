import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wqlqp4bkw.css';
import '../../css/g/g87k_q6wj.css';
import '../../css/b/book9sb4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wqlqp4bkw"/><path class="g87k_q6wj"/><path class="book9sb4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-slash-outline"} {...others} />);
}

export default Component;
