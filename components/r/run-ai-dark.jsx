import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/re_nl42ot.css';
import '../../css/n/nkdme90hv.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="re_nl42ot"/><path class="nkdme90hv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:run-ai-dark"} {...others} />);
}

export default Component;
