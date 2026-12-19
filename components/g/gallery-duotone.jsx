import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aqsv5ib0z.css';
import '../../css/b/beene2b4z.css';
import '../../css/i/icz10ikhc.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/q/q7k8f7bec.css';
import '../../css/s/siswo8bzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aqsv5ib0z"/><path class="beene2b4z"/><path class="icz10ikhc"/></g><path class="g7faa2bnd"/><path class="q7k8f7bec"/><path class="siswo8bzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-duotone"} {...others} />);
}

export default Component;
