import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rj-v7tbuj.css';
import '../../css/n/ndvj2fxjr.css';
import '../../css/e/eovktwpbq.css';
import '../../css/z/zmo17s74k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rj-v7tbuj"/><path class="ndvj2fxjr"/><path class="eovktwpbq"/><path class="zmo17s74k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-heart-filled"} {...others} />);
}

export default Component;
