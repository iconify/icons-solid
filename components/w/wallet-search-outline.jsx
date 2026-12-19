import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m3hjkqbdg.css';
import '../../css/r/r8ezsnbcr.css';
import '../../css/l/l7gfy4baa.css';
import '../../css/f/fnope_27i.css';
import '../../css/u/ua5paacri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m3hjkqbdg"/><path class="r8ezsnbcr"/><path class="l7gfy4baa"/><path class="fnope_27i"/><path class="ua5paacri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-search-outline"} {...others} />);
}

export default Component;
