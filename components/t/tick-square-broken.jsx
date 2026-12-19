import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/a/atsg96b-x.css';
import '../../css/j/j9ykipbiv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="atsg96b-x"/><path class="j9ykipbiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tick-square-broken"} {...others} />);
}

export default Component;
