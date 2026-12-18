import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5r3noqox.css';
import '../../css/m/mtj9-o60i.css';
import '../../css/d/dgdzr9byq.css';
import '../../css/u/uz17ewbgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="e5r3noqox"/><path class="mtj9-o60i"/><circle class="dgdzr9byq"/><path class="uz17ewbgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:phishing"} {...others} />);
}

export default Component;
