import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fme8ezbcv.css';
import '../../css/d/d4k_w0c1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fme8ezbcv"/><path class="d4k_w0c1t"/><line x1="3.5" x2="9.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:autocorrect"} {...others} />);
}

export default Component;
