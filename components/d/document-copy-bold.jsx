import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/ta4se0wkt.css';
import '../../css/t/tunie4otz.css';
import '../../css/h/hp9jxgk4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ta4se0wkt"/><path class="tunie4otz"/><path class="hp9jxgk4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-copy-bold"} {...others} />);
}

export default Component;
