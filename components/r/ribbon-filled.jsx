import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/ra1szzi3x.css';
import '../../css/x/xnjk8e43g.css';
import '../../css/j/j_faeabuy.css';
import '../../css/w/wuzq_3swl.css';
import '../../css/i/iligebc0l.css';
import '../../css/h/ha152abug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGBhJMizaj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ra1szzi3x"/><path class="xnjk8e43g"/><path class="j_faeabuy"/><path class="wuzq_3swl"/></mask><g mask="url(#SVGBhJMizaj)"><path class="iligebc0l"/><path class="ha152abug"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ribbon-filled"} {...others} />);
}

export default Component;
