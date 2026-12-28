import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jw1a2r8nn.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="jw1a2r8nn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:sonarqubeserver-wordmark"} {...others} />);
}

export default Component;
