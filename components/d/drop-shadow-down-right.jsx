import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/abb0obb5g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="abb0obb5g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:drop-shadow-down-right"} {...others} />);
}

export default Component;
