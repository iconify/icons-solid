import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g0t3_cchy.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="g0t3_cchy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:centered-text"} {...others} />);
}

export default Component;
