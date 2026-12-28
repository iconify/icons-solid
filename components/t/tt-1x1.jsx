import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dw5x57bsw.css';
import '../../css/x/xftlnoylv.css';
import '../../css/h/hqoydia0l.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="dw5x57bsw"/><path class="xftlnoylv"/><path class="hqoydia0l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tt-1x1"} {...others} />);
}

export default Component;
