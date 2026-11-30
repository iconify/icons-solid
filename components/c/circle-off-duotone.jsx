import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n6b-qtb2y.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/w/wlnpkzbea.css';
import '../../css/f/ftxrmu3gb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n6b-qtb2y"/><path class="sxs-rfblv"/><path class="wlnpkzbea"/><path class="ftxrmu3gb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-off-duotone"} {...others} />);
}

export default Component;
