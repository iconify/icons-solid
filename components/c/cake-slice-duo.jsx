import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_snsdbkl.css';
import '../../css/q/qtz8knbbd.css';
import '../../css/w/w9xrz5bdh.css';
import '../../css/j/jpwbj7bkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e_snsdbkl"/><path class="qtz8knbbd wm-a"/><path class="w9xrz5bdh wm-a"/><path class="jpwbj7bkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cake-slice-duo"} {...others} />);
}

export default Component;
