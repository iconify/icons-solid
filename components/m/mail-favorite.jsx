import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/h/hijprrbwc.css';
import '../../css/k/kev41-b3i.css';
import '../../css/w/w959qsbvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="hijprrbwc"/><path class="kev41-b3i"/><path class="w959qsbvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-favorite"} {...others} />);
}

export default Component;
