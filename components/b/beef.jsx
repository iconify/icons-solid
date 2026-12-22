import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gbuukbb5b.css';
import '../../css/d/d_s18jb0h.css';
import '../../css/h/hbo2rla-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gbuukbb5b"/><path class="d_s18jb0h"/><path class="hbo2rla-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:beef"} {...others} />);
}

export default Component;
