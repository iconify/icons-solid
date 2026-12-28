import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gaz0l7mgl.css';
import '../../css/i/i231l3b7a.css';
import '../../css/r/rl_ngsqay.css';
import '../../css/l/lhegfctce.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="gaz0l7mgl"/><path class="i231l3b7a"/><path class="rl_ngsqay"/><path class="lhegfctce"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jm-1x1"} {...others} />);
}

export default Component;
