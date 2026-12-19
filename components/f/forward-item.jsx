import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ly5-os_2r.css';
import '../../css/g/gp_6r3pkm.css';
import '../../css/c/c6y022u1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ly5-os_2r"/><path class="gp_6r3pkm"/><path class="c6y022u1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-item"} {...others} />);
}

export default Component;
