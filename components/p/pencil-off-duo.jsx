import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yupv2wbov.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/r/rlxe79bbc.css';
import '../../css/j/jm-o6kx0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yupv2wbov"/><path class="qr4ochb5c wm-s"/><path class="rlxe79bbc"/><path class="jm-o6kx0w wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pencil-off-duo"} {...others} />);
}

export default Component;
