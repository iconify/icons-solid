import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kzeg54b4h.css';
import '../../css/l/ltrlsebhh.css';
import '../../css/s/spzci0bty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kzeg54b4h"/><path class="ltrlsebhh"/><path class="spzci0bty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:captcha"} {...others} />);
}

export default Component;
