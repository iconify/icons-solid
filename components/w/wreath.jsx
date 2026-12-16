import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q_l53347i.css';
import '../../css/g/geycy00vi.css';
import '../../css/g/gu8rvobpd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q_l53347i wm-k"/><path class="geycy00vi wm-a"/><path class="gu8rvobpd wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:wreath"} {...others} />);
}

export default Component;
