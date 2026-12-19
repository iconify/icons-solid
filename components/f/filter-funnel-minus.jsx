import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tpua3ub9v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tpua3ub9v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:filter-funnel-minus"} {...others} />);
}

export default Component;
