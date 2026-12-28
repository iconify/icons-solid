import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ez6rd0coq.css';
import '../../css/r/rexhl7p_k.css';
import '../../css/q/qlxbqgank.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ez6rd0coq"/><path class="rexhl7p_k"/><path class="qlxbqgank"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:duplicacy-exporter-light"} {...others} />);
}

export default Component;
