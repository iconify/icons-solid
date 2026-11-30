import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iw0s9qonl.css';
import '../../css/e/eav0gbcgm.css';
import '../../css/f/flqqtubxe.css';
import '../../css/x/xodju9bvn.css';
import '../../css/q/q6__uqq9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGfYChWbpr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iw0s9qonl"/><path class="eav0gbcgm"/></mask><g mask="url(#SVGfYChWbpr)"><path class="flqqtubxe"/></g><path class="xodju9bvn"/><path class="q6__uqq9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:squirrel-filled"} {...others} />);
}

export default Component;
