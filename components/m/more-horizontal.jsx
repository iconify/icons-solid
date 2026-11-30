import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h3ssz4brz.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/n/nesecns4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h3ssz4brz"/><path class="iphwh6h1s"/><path class="nesecns4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:more-horizontal"} {...others} />);
}

export default Component;
