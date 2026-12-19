import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/il4crybxl.css';
import '../../css/j/j4ct5m05n.css';
import '../../css/k/k0_u3wkgb.css';
import '../../css/z/zxx0megje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="il4crybxl"/><path class="j4ct5m05n"/><path class="k0_u3wkgb"/><path class="zxx0megje"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-2-twotone"} {...others} />);
}

export default Component;
