import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lnwzfmiey.css';
import '../../css/d/df3jekbck.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lnwzfmiey"/><path class="df3jekbck"/><path class="yjrmktboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pin-check"} {...others} />);
}

export default Component;
