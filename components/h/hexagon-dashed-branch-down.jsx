import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r3qy-dv9r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r3qy-dv9r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hexagon-dashed-branch-down"} {...others} />);
}

export default Component;
