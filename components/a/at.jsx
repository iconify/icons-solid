import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ip1obgbcd.css';
import '../../css/a/aqhok2bbj.css';
import '../../css/g/gfhak7blg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ip1obgbcd"/><circle class="aqhok2bbj"/><path class="gfhak7blg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:at"} {...others} />);
}

export default Component;
