import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/i/ig_0k24rp.css';
import '../../css/h/h_ndlokjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fh4lmqtdw"/><path class="ig_0k24rp"/><path class="h_ndlokjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-1-bulk"} {...others} />);
}

export default Component;
