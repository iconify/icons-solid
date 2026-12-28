import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lrjfk_mhp.css';
import '../../css/z/zs324bcmc.css';
import '../../css/t/t4i5wyb0y.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lrjfk_mhp"/><path class="zs324bcmc"/><path class="t4i5wyb0y"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:receipt-ai"} {...others} />);
}

export default Component;
