import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fq444wb_z.css';
import '../../css/e/eovktwpbq.css';
import '../../css/z/zmo17s74k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fq444wb_z"/><path class="eovktwpbq"/><path class="zmo17s74k"/><path class="eovktwpbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-heart-duotone"} {...others} />);
}

export default Component;
