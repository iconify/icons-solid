import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lo62dmb_o.css';
import '../../css/v/vxfk40brn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lo62dmb_o"/><path class="vxfk40brn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:shield-check-contrast"} {...others} />);
}

export default Component;
