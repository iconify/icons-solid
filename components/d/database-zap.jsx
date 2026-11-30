import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n77bxdbzo.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/w/wsrzx3bfp.css';
import '../../css/q/qd-o-j-xs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n77bxdbzo"/><path class="yisdr-bxs"/><path class="wsrzx3bfp"/><path class="qd-o-j-xs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-zap"} {...others} />);
}

export default Component;
