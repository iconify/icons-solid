import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/eee72vxgu.css';
import '../../css/f/fif-kxfen.css';
import '../../css/q/qtmv4zpki.css';
import '../../css/b/b8c75mb4i.css';
import '../../css/v/vbp9e9bha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGLtpYnD9I" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="eee72vxgu"/><path class="fif-kxfen"/><path class="qtmv4zpki"/></mask><g mask="url(#SVGLtpYnD9I)"><path class="b8c75mb4i"/></g><path class="vbp9e9bha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:house-plus-filled"} {...others} />);
}

export default Component;
