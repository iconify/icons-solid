import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gcruzwbyo.css';
import '../../css/z/zncszjb8v.css';
import '../../css/y/yep34svbc.css';
import '../../css/j/jkd4grugq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gcruzwbyo"/><path class="zncszjb8v"/><path class="yep34svbc"/><path class="jkd4grugq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:volume-filled"} {...others} />);
}

export default Component;
