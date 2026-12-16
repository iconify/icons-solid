import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ind8sfb8r.css';
import '../../css/n/n8zbrqsir.css';
import '../../css/d/dxbpe0bgw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ind8sfb8r"/><path class="n8zbrqsir"/><path class="dxbpe0bgw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:pinata"} {...others} />);
}

export default Component;
