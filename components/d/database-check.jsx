import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/be8f3lbmm.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/a/apbxdlz0y.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="be8f3lbmm"/><path class="yisdr-bxs"/><path class="apbxdlz0y"/><path class="wy_67ibjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-check"} {...others} />);
}

export default Component;
