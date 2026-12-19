import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrn231b_g.css';
import '../../css/e/ehhk81bsp.css';
import '../../css/t/tj_25abfb.css';
import '../../css/q/qtbwgnbxs.css';
import '../../css/b/br15trb9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wrn231b_g"/><path class="ehhk81bsp"/><path class="tj_25abfb"/><path class="qtbwgnbxs"/><path class="br15trb9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pet-twotone"} {...others} />);
}

export default Component;
