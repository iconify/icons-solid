import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jwzt44d_l.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="jwzt44d_l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:atlassian-statuspage-dark"} {...others} />);
}

export default Component;
