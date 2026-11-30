import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iqlqatclm.css';
import '../../css/m/mv3adgo9h.css';
import '../../css/i/im5einwft.css';
import '../../css/j/jy9mvmxrh.css';
import '../../css/m/mlp4fjbyw.css';
import '../../css/j/j-htu1e7b.css';
import '../../css/z/znyliiw1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGdPAiyIFD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iqlqatclm"/></mask><g mask="url(#SVGdPAiyIFD)"><path class="mv3adgo9h"/><path class="im5einwft"/><path class="jy9mvmxrh"/><path class="mlp4fjbyw"/><path class="j-htu1e7b"/></g><path class="znyliiw1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-house-filled"} {...others} />);
}

export default Component;
