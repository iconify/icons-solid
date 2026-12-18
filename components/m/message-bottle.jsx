import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rx1-bcb3a.css';
import '../../css/i/igba8ib0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rx1-bcb3a"/><path class="igba8ib0f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:message-bottle"} {...others} />);
}

export default Component;
