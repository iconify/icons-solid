import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ilvi0acyx.css';
import '../../css/h/h91n-5bie.css';
import '../../css/g/gjw4sld6i.css';
import '../../css/t/txgd99mwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ilvi0acyx"/><path class="h91n-5bie"/><path class="gjw4sld6i"/><path class="txgd99mwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:additem-outline"} {...others} />);
}

export default Component;
