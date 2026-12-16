import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qqcm1o9ya.css';
import '../../css/n/nxlv8jbrh.css';
import '../../css/x/x2azwh2nd.css';
import '../../css/h/h17e1fbyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qqcm1o9ya wm-shadow"/><path class="nxlv8jbrh wm-shadow"/><path class="x2azwh2nd"/><path class="h17e1fbyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:skateboard"} {...others} />);
}

export default Component;
