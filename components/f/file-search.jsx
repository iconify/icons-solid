import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/o7qhtactx.css';
import '../../css/l/lllogccpz.css';
import '../../css/u/u4yrzu1mv.css';
import '../../css/r/rbm41o1un.css';
import '../../css/n/nkiktfbzc.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="o7qhtactx"/><path class="lllogccpz"/><path class="u4yrzu1mv wm-shine"/><path class="rbm41o1un wm-k"/><path class="nkiktfbzc wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-search"} {...others} />);
}

export default Component;
