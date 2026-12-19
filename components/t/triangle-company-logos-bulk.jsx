import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iem1we_2i.css';
import '../../css/o/o4bzg1bsh.css';
import '../../css/e/e_z8tccin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="iem1we_2i"/><path class="o4bzg1bsh"/><path class="e_z8tccin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-company-logos-bulk"} {...others} />);
}

export default Component;
