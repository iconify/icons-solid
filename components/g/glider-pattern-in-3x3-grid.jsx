import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b_iz0pigm.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="b_iz0pigm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:glider-pattern-in-3x3-grid"} {...others} />);
}

export default Component;
