import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sg3tfst1w.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="sg3tfst1w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:cubepath-dark"} {...others} />);
}

export default Component;
