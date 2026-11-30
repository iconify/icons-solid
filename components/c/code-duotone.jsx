import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z4k5tqb3n.css';
import '../../css/t/tnkriacgk.css';
import '../../css/w/w805mabcn.css';
import '../../css/g/g2kvxkvux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z4k5tqb3n"/><path class="tnkriacgk"/><path class="w805mabcn"/><path class="g2kvxkvux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:code-duotone"} {...others} />);
}

export default Component;
