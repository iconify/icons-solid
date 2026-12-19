import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/m/m74ra7j7q.css';
import '../../css/y/y4h1n14qi.css';
import '../../css/g/g8d1idd1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="m74ra7j7q"/><path class="y4h1n14qi"/><path class="g8d1idd1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-open-twotone"} {...others} />);
}

export default Component;
