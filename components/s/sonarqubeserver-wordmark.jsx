import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gyb84vb5g.css';
import '../../css/f/fu0mtacrt.css';
import '../../css/u/uvkimrb6s.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="gyb84vb5g"/><path class="fu0mtacrt"/><path class="uvkimrb6s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:sonarqubeserver-wordmark"} {...others} />);
}

export default Component;
