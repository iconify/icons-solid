import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qx1u7lcno.css';
import '../../css/s/sch-0lb-w.css';
import '../../css/z/zxx0megje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qx1u7lcno"/><path class="sch-0lb-w"/><path class="zxx0megje"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-out-2-twotone"} {...others} />);
}

export default Component;
