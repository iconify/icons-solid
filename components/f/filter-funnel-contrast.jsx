import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v9dpwobwb.css';
import '../../css/s/srtrwpbcp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v9dpwobwb"/><path class="srtrwpbcp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-funnel-contrast"} {...others} />);
}

export default Component;
