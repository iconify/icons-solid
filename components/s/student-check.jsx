import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xbq8yeb1n.css';
import '../../css/o/o2z58rb2r.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xbq8yeb1n"/><path class="o2z58rb2r"/><line x1="19" x2="19" y1="5.25" y2="8.75"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:student-check"} {...others} />);
}

export default Component;
