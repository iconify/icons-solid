import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nlfmqdx1o.css';
import '../../css/k/kinh9fb-x.css';
import '../../css/s/sx5higwlu.css';
import '../../css/b/b9rbnwb8n.css';
import '../../css/h/hhpjg1p4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="nlfmqdx1o wm-shadow"/><path class="kinh9fb-x"/><path class="sx5higwlu"/><path class="b9rbnwb8n"/><path class="hhpjg1p4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:taco"} {...others} />);
}

export default Component;
