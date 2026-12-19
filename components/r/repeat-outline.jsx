import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/faa7qjbxg.css';
import '../../css/z/z20hnhknd.css';
import '../../css/g/g9ybzdb-j.css';
import '../../css/i/i59g3gnzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="faa7qjbxg"/><path class="z20hnhknd"/><path class="g9ybzdb-j"/><path class="i59g3gnzy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat-outline"} {...others} />);
}

export default Component;
