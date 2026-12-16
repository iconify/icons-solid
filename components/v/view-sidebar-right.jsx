import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tiw44op1q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tiw44op1q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:view-sidebar-right"} {...others} />);
}

export default Component;
