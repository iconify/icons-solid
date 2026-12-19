import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pc3wlwbjj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pc3wlwbjj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-chevron-double-down-left"} {...others} />);
}

export default Component;
