import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qayqhdb_p.css';
import '../../css/i/io51pus1x.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="qayqhdb_p"/><path class="io51pus1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:folder-simple-clock-duotone"} {...others} />);
}

export default Component;
