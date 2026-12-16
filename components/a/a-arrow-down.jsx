import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/x/xig5m5byn.css';
import '../../css/x/xae2n9b5j.css';
import '../../css/e/evqcb0yqa.css';
import '../../css/x/xzl5qacvz.css';
import '../../css/z/zs74gd5ux.css';
import '../../css/l/lbizpqlff.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow xig5m5byn"/><path class="xae2n9b5j"/><path class="evqcb0yqa"/><path class="xzl5qacvz"/><path class="wm-shine zs74gd5ux"/><path class="lbizpqlff wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:a-arrow-down"} {...others} />);
}

export default Component;
