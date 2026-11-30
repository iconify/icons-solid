import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/cgon3r0xg.css';
import '../../css/y/yu5bbv23y.css';
import '../../css/a/aj4gd9b1e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGD03Bgbng" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cgon3r0xg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yu5bbv23y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aj4gd9b1e"/></g></mask><rect mask="url(#SVGD03Bgbng)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shovel-filled"} {...others} />);
}

export default Component;
