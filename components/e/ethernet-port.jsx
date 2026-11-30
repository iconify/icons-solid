import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ra20m6byr.css';
import '../../css/q/qqyehorxb.css';
import '../../css/j/js1bubgxe.css';
import '../../css/p/p0ei9dbtb.css';
import '../../css/h/heoc12cui.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="ra20m6byr"/><path transform="translate(-.664 -.664)scale(1.083)" class="qqyehorxb"/><path transform="translate(-.664 -.664)scale(1.083)" class="js1bubgxe"/><path transform="translate(-.664 -.664)scale(1.083)" class="p0ei9dbtb"/><path transform="translate(-.664 -.664)scale(1.083)" class="heoc12cui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ethernet-port"} {...others} />);
}

export default Component;
