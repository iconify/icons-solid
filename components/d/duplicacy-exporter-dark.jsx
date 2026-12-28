import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/enva8j16b.css';
import '../../css/k/k412g5plh.css';
import '../../css/e/ei8-n8ngw.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="enva8j16b"/><path class="k412g5plh"/><path class="ei8-n8ngw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:duplicacy-exporter-dark"} {...others} />);
}

export default Component;
