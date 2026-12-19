import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kg6xg9byq.css';
import '../../css/c/cna48gb8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kg6xg9byq"/><path class="cna48gb8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-off-twotone"} {...others} />);
}

export default Component;
