import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yiwd_gn-b.css';
import '../../css/h/h1ajs4b-u.css';
import '../../css/f/fz-v0sr0z.css';
import '../../css/p/p_uv4-vul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yiwd_gn-b"/><path class="h1ajs4b-u"/><path class="fz-v0sr0z"/><path class="p_uv4-vul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-merge-conflict"} {...others} />);
}

export default Component;
