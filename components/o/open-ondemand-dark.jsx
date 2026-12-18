import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jfr4_ybyr.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="jfr4_ybyr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:open-ondemand-dark"} {...others} />);
}

export default Component;
