import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f-5vkib5x.css';
import '../../css/q/qui1j3b2r.css';
import '../../css/p/p-j3plbxq.css';
import '../../css/d/d7684284k.css';
import '../../css/s/sufaa0ipe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f-5vkib5x"/><path class="qui1j3b2r"/><path class="p-j3plbxq"/><path class="d7684284k"/><path class="sufaa0ipe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blend-2-bulk"} {...others} />);
}

export default Component;
