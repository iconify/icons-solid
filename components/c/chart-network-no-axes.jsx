import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cen-2-bvu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cen-2-bvu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-network-no-axes"} {...others} />);
}

export default Component;
