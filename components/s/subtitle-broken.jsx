import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/seg7yc65s.css';
import '../../css/d/d6yi4zb2x.css';
import '../../css/t/tode2l7rg.css';
import '../../css/v/v7b4aacdm.css';
import '../../css/x/x3zsd3eon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="seg7yc65s"/><path class="d6yi4zb2x"/><path class="tode2l7rg"/><path class="v7b4aacdm"/><path class="x3zsd3eon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:subtitle-broken"} {...others} />);
}

export default Component;
