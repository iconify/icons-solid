import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sd8m2-b2e.css';
import '../../css/x/x4b-mqqlh.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="sd8m2-b2e"/><path class="x4b-mqqlh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:oh-my-cpa-light"} {...others} />);
}

export default Component;
