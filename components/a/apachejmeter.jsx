import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/apwbmuv8y.css';
import '../../css/s/sc7hf4byg.css';
import '../../css/k/k_7wwf8-q.css';
import '../../css/r/rkvq_t7hb.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="apwbmuv8y"/><path class="sc7hf4byg"/><path class="k_7wwf8-q"/><path class="rkvq_t7hb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:apachejmeter"} {...others} />);
}

export default Component;
