import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bpacdk-_r.css';
import '../../css/x/xhnlt_ojd.css';
import '../../css/j/js7ilx3jc.css';
import '../../css/d/dlcawnbnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bpacdk-_r"/><rect class="xhnlt_ojd"/><line x1="6" x2="10" y1="5.5" y2="5.5"/><line x1="14" x2="18" y1="5.5" y2="5.5"/><circle class="js7ilx3jc"/><circle class="dlcawnbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bezier-curve"} {...others} />);
}

export default Component;
