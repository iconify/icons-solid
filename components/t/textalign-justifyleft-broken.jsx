import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adtiq9pim.css';
import '../../css/n/nm3ax4ust.css';
import '../../css/g/gwhcamb_k.css';
import '../../css/y/y2lr1p2xw.css';
import '../../css/r/rf7jg9cdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adtiq9pim"/><path class="nm3ax4ust"/><path class="gwhcamb_k"/><path class="y2lr1p2xw"/><path class="rf7jg9cdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyleft-broken"} {...others} />);
}

export default Component;
