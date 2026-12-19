import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iecun0b8k.css';
import '../../css/t/tunie4otz.css';
import '../../css/h/hp9jxgk4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="iecun0b8k"/><path class="tunie4otz"/><path class="hp9jxgk4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-copy-bulk"} {...others} />);
}

export default Component;
