import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a7-1bnbtc.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/e/es16eus7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="a7-1bnbtc"/><path class="oe-v6jb4s"/><path class="es16eus7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:live-photo"} {...others} />);
}

export default Component;
