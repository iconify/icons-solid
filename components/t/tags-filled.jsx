import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ag14nhbmp.css';
import '../../css/g/gkbu25b3d.css';
import '../../css/c/cz-po7b0i.css';
import '../../css/q/q0fmjm9dy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPBsE7bBg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ag14nhbmp"/></mask><g mask="url(#SVGPBsE7bBg)"><path class="gkbu25b3d"/><path class="cz-po7b0i"/></g><path class="q0fmjm9dy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tags-filled"} {...others} />);
}

export default Component;
