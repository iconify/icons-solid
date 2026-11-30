import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/m/mok66-bhn.css';
import '../../css/b/b-zxejkbt.css';
import '../../css/i/iw010m32a.css';
import '../../css/v/vvsacmbvm.css';
import '../../css/h/h7el7udao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGgRI8nbRl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="mok66-bhn"/></mask><g mask="url(#SVGgRI8nbRl)"><path class="b-zxejkbt"/><path class="iw010m32a"/><path class="vvsacmbvm"/></g><path class="h7el7udao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-clock-filled"} {...others} />);
}

export default Component;
