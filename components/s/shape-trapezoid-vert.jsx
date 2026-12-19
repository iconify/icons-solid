import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jokig0pbm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jokig0pbm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-trapezoid-vert"} {...others} />);
}

export default Component;
