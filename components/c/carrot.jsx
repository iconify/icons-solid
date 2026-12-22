import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w-9ok5yel.css';
import '../../css/t/tt3et8b5w.css';
import '../../css/g/gygz1-b_c.css';
import '../../css/h/hvhqlg-dv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="w-9ok5yel"/><path class="tt3et8b5w"/><path class="gygz1-b_c"/><path class="hvhqlg-dv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:carrot"} {...others} />);
}

export default Component;
