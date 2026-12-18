import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lm47cvpbz.css';
import '../../css/y/yxan58bzl.css';
import '../../css/q/qppy0zb2b.css';
import '../../css/h/hft939i-h.css';
import '../../css/j/j09ctgblu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lm47cvpbz"/><path class="yxan58bzl"/><path class="qppy0zb2b"/><path class="hft939i-h"/><path class="j09ctgblu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diagram-flow-horizontal"} {...others} />);
}

export default Component;
