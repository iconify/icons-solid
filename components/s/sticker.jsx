import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/etqxr_h9v.css';
import '../../css/b/bti33bblr.css';
import '../../css/u/unpfs1beg.css';
import '../../css/f/fp8he2b6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="etqxr_h9v"/><path class="bti33bblr"/><path class="unpfs1beg"/><path class="fp8he2b6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticker"} {...others} />);
}

export default Component;
