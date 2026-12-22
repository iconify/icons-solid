import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/smucyac2v.css';
import '../../css/i/i74m58b3e.css';
import '../../css/g/gkm61ob6o.css';
import '../../css/f/fnlqdws6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="smucyac2v"/><path class="i74m58b3e"/><path class="gkm61ob6o"/><path class="fnlqdws6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-off"} {...others} />);
}

export default Component;
