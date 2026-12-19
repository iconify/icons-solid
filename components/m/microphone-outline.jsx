import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/chcyjbxkf.css';
import '../../css/b/bjf-rwbss.css';
import '../../css/b/bbqb_x4-k.css';
import '../../css/u/usg2ox14w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="chcyjbxkf"/><path class="bjf-rwbss"/><path class="bbqb_x4-k"/><path class="usg2ox14w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-outline"} {...others} />);
}

export default Component;
