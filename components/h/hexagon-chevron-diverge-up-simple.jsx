import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vxk0rbf9p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vxk0rbf9p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hexagon-chevron-diverge-up-simple"} {...others} />);
}

export default Component;
