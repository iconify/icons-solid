import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fvtjlhbco.css';
import '../../css/t/thueji90i.css';
import '../../css/k/kdkuufeip.css';
import '../../css/x/xua_lnbnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fvtjlhbco"/><path class="thueji90i"/><path class="kdkuufeip"/><path class="xua_lnbnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-bold"} {...others} />);
}

export default Component;
