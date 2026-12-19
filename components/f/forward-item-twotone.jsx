import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ly5-os_2r.css';
import '../../css/j/jess_dncc.css';
import '../../css/s/skad7fb9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ly5-os_2r"/><path class="jess_dncc"/><path class="skad7fb9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-item-twotone"} {...others} />);
}

export default Component;
