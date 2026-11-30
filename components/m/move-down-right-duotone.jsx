import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hegr-cafx.css';
import '../../css/c/ci8u9_cng.css';
import '../../css/n/ndfajnbpk.css';
import '../../css/f/foskpiblu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hegr-cafx"/><path class="ci8u9_cng"/><path class="ndfajnbpk"/><path class="foskpiblu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-down-right-duotone"} {...others} />);
}

export default Component;
