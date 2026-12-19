import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zo7_0z3oi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zo7_0z3oi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-seal"} {...others} />);
}

export default Component;
