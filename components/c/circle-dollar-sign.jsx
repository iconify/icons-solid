import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c70d2lbwy.css';
import '../../css/g/gu5m7m5-i.css';
import '../../css/f/fpacl3b_n.css';
import '../../css/x/xdcffu_cn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="c70d2lbwy"/><path class="gu5m7m5-i"/><path class="fpacl3b_n"/><path class="xdcffu_cn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:circle-dollar-sign"} {...others} />);
}

export default Component;
