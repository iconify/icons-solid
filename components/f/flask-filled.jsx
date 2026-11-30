import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/z_p3x2zgp.css';
import '../../css/j/j5eiwpfqp.css';
import '../../css/f/fv3ye0buw.css';
import '../../css/t/tdkluy51h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGKvk6kwvE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="z_p3x2zgp"/></mask><g mask="url(#SVGKvk6kwvE)"><path class="j5eiwpfqp"/></g><path class="fv3ye0buw"/><path class="tdkluy51h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flask-filled"} {...others} />);
}

export default Component;
