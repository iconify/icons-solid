import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j7_ks5fvo.css';
import '../../css/w/wsv1_ur8a.css';
import '../../css/m/mcql7qdct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j7_ks5fvo"/><path class="wsv1_ur8a"/><path class="mcql7qdct"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:submarine"} {...others} />);
}

export default Component;
