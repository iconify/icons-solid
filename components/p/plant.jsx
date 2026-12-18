import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-on7lbjz.css';
import '../../css/v/vo-0z0bst.css';
import '../../css/z/zv5bxcclk.css';
import '../../css/w/wy1l_q9bf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m-on7lbjz"/><path class="vo-0z0bst"/><path class="zv5bxcclk"/><path class="wy1l_q9bf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:plant"} {...others} />);
}

export default Component;
