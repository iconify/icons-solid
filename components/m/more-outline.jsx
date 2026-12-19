import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l0a5eobfg.css';
import '../../css/x/xqcq8fb8n.css';
import '../../css/a/aby2gllyw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l0a5eobfg"/><path class="xqcq8fb8n"/><path class="aby2gllyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-outline"} {...others} />);
}

export default Component;
