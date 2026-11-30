import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u03tatb3o.css';
import '../../css/u/uq-rd6b0j.css';
import '../../css/y/yyior6wnp.css';
import '../../css/t/tqmfg9bzl.css';
import '../../css/w/w0esgjbqg.css';
import '../../css/v/vv-9tjurc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGd66l2YqF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u03tatb3o"/><path class="uq-rd6b0j"/><path class="yyior6wnp"/><path class="tqmfg9bzl"/></mask><g mask="url(#SVGd66l2YqF)"><path class="w0esgjbqg"/><path class="vv-9tjurc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ruler-filled"} {...others} />);
}

export default Component;
