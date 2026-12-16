import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/b/bvjb43l6y.css';
import '../../css/v/vglvy7hft.css';
import '../../css/o/oydwymqzf.css';
import '../../css/d/dx0tihbht.css';
import '../../css/q/qf-zjlbia.css';
import '../../css/a/anlewcbxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="bvjb43l6y wm-shadow"/><path class="vglvy7hft"/><path class="oydwymqzf"/><path class="dx0tihbht"/><path class="qf-zjlbia wm-shine"/><path class="anlewcbxw wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:snake"} {...others} />);
}

export default Component;
