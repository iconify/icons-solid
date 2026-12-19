import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umiyr4-1v.css';
import '../../css/a/azo_sacna.css';
import '../../css/b/bxsm9wxzc.css';
import '../../css/g/glwkzrbxi.css';
import '../../css/v/vve7qgfdt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umiyr4-1v"/><path class="azo_sacna"/><path class="bxsm9wxzc"/><path class="glwkzrbxi"/><path class="vve7qgfdt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-copy-twotone"} {...others} />);
}

export default Component;
