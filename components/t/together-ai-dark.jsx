import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tqwg8nb_s.css';
import '../../css/z/zccakkbcq.css';
import '../../css/k/kc9joxb-w.css';

const viewBox = {"width":484.98,"height":452.5};
const content = `<path class="tqwg8nb_s"/><path class="zccakkbcq"/><path class="kc9joxb-w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:together-ai-dark"} {...others} />);
}

export default Component;
