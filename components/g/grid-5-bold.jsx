import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bm4qiub5a.css';
import '../../css/i/i83d8acia.css';
import '../../css/k/kv-qjcavn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bm4qiub5a"/><path class="i83d8acia"/><path class="kv-qjcavn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-5-bold"} {...others} />);
}

export default Component;
