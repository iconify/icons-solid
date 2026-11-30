import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qljakeb8w.css';
import '../../css/y/ytokm0bow.css';
import '../../css/x/xzenzfbbf.css';
import '../../css/f/fv2f_ibfx.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGe7ziMdIi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qljakeb8w"/><path class="ytokm0bow"/><path class="xzenzfbbf"/><path class="fv2f_ibfx"/></mask><g mask="url(#SVGe7ziMdIi)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panel-left-dashed-filled"} {...others} />);
}

export default Component;
