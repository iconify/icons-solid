import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zjxd03blg.css';
import '../../css/g/g-i5st_va.css';
import '../../css/q/q-i293b5l.css';
import '../../css/y/yvnojpxnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCzkhKbNi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zjxd03blg"/></mask><g mask="url(#SVGCzkhKbNi)"><path class="g-i5st_va"/></g><path class="q-i293b5l"/><path class="yvnojpxnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beaker-filled"} {...others} />);
}

export default Component;
