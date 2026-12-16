import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9o63wkuk.css';
import '../../css/v/vb53fh55c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f9o63wkuk"/><path class="vb53fh55c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:camera-automatically-01"} {...others} />);
}

export default Component;
