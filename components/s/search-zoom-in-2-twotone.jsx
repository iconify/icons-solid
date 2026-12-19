import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ynlqarbty.css';
import '../../css/z/zw9p7ac5a.css';
import '../../css/s/sch-0lb-w.css';
import '../../css/z/zxx0megje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ynlqarbty"/><path class="zw9p7ac5a"/></g><path class="sch-0lb-w"/><path class="zxx0megje"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-in-2-twotone"} {...others} />);
}

export default Component;
