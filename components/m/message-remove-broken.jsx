import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z3393ccni.css';
import '../../css/n/nm13g0b-l.css';
import '../../css/k/k4lgzvb8x.css';
import '../../css/g/gqmipd94t.css';
import '../../css/z/znxty-bcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="z3393ccni"/><path class="nm13g0b-l"/><path class="k4lgzvb8x"/><path class="gqmipd94t"/><path class="znxty-bcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-remove-broken"} {...others} />);
}

export default Component;
