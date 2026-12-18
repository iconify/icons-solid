import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/e/e-9es3b6v.css';
import '../../css/l/lm47cvpbz.css';
import '../../css/i/ixxunum_i.css';
import '../../css/k/kt9axsepg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="e-9es3b6v"/><path class="lm47cvpbz"/><path class="ixxunum_i"/><path class="kt9axsepg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hd"} {...others} />);
}

export default Component;
