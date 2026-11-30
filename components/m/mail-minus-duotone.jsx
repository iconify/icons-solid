import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wvbbq7zbp.css';
import '../../css/r/r9-8m60qe.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/t/td9izue3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wvbbq7zbp"/><path class="r9-8m60qe"/><path class="rhstsgbkl"/><path class="td9izue3p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-minus-duotone"} {...others} />);
}

export default Component;
