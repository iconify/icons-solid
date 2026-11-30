import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/lyfq9hhev.css';
import '../../css/n/nezvxwfyu.css';
import '../../css/a/afdpvn4ss.css';
import '../../css/j/jmjk_-bis.css';
import '../../css/t/tthwrtzkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlAgKQcZE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="lyfq9hhev"/><path class="nezvxwfyu"/></mask><g mask="url(#SVGlAgKQcZE)"><path class="afdpvn4ss"/><path class="jmjk_-bis"/></g><path class="tthwrtzkx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:images-filled"} {...others} />);
}

export default Component;
