import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vo4x1obyb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vo4x1obyb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-quadrilateral-right"} {...others} />);
}

export default Component;
