import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dtesxbj3y.css';
import '../../css/a/amlmg7b2n.css';
import '../../css/q/q3xntpbtu.css';
import '../../css/q/qokhgub3b.css';
import '../../css/b/bdpbitgje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dtesxbj3y"/><path class="amlmg7b2n"/><path class="q3xntpbtu wm-shine"/><path class="qokhgub3b wm-k"/><path class="bdpbitgje wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:drone"} {...others} />);
}

export default Component;
