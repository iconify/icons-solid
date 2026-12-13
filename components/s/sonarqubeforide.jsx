import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mbpiq9b_b.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="mbpiq9b_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:sonarqubeforide"} {...others} />);
}

export default Component;
