import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/t7tkbsbgo.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/g/g_tp0ngdh.css';
import '../../css/r/rgx5-1axj.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMq13iboR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="t7tkbsbgo"/><path class="myh6kbc8e"/><path class="g_tp0ngdh"/><path class="rgx5-1axj"/></mask><g mask="url(#SVGMq13iboR)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cassette-filled"} {...others} />);
}

export default Component;
