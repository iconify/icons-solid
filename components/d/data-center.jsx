import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b795vobfp.css';
import '../../css/r/rqr4eobpa.css';
import '../../css/v/vp4n_qhci.css';
import '../../css/k/k3u07kbhq.css';
import '../../css/i/ifym7ib0j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="b795vobfp"/><rect class="rqr4eobpa"/><path class="vp4n_qhci"/><circle class="k3u07kbhq"/><circle class="ifym7ib0j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:data-center"} {...others} />);
}

export default Component;
