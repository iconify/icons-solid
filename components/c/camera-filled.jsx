import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s9klsjtid.css';
import '../../css/z/zdwvkzb5g.css';
import '../../css/f/fblvpxkay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGLfSLjbPD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s9klsjtid"/></mask><g mask="url(#SVGLfSLjbPD)"><path class="zdwvkzb5g"/><path class="fblvpxkay"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:camera-filled"} {...others} />);
}

export default Component;
