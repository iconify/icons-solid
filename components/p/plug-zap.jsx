import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xh0sv_2lz.css';
import '../../css/k/ke88n5bpo.css';
import '../../css/q/qd-o-j-xs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xh0sv_2lz"/><path class="ke88n5bpo"/><path class="qd-o-j-xs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:plug-zap"} {...others} />);
}

export default Component;
