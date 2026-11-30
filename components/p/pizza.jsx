import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m2jz3fbvq.css';
import '../../css/r/rtiz7ib1k.css';
import '../../css/w/wvc8ibboi.css';
import '../../css/m/m_s6vbc5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="m2jz3fbvq"/><path class="rtiz7ib1k"/><path class="wvc8ibboi"/><path class="m_s6vbc5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pizza"} {...others} />);
}

export default Component;
