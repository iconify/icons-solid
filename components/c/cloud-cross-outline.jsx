import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i8ct9gb0o.css';
import '../../css/i/i9ede2bif.css';
import '../../css/j/jwbzipj2t.css';
import '../../css/z/ziv4ur4pi.css';
import '../../css/s/sv5wzwbww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i8ct9gb0o"/><path class="i9ede2bif"/><path class="jwbzipj2t"/><path class="ziv4ur4pi"/><path class="sv5wzwbww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-cross-outline"} {...others} />);
}

export default Component;
