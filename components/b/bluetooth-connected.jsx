import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xnbponb2o.css';
import '../../css/k/kogz9siig.css';
import '../../css/f/fma6wn9dv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xnbponb2o"/><path class="kogz9siig"/><path class="fma6wn9dv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bluetooth-connected"} {...others} />);
}

export default Component;
