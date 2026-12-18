import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gy--j1kyh.css';
import '../../css/o/om8ew6g_s.css';
import '../../css/m/mfl_l-l0x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gy--j1kyh"/><path class="om8ew6g_s"/><path class="mfl_l-l0x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sparkle-ai-01-solid"} {...others} />);
}

export default Component;
