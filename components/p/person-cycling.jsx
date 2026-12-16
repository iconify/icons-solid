import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/i/i1qvydbvl.css';
import '../../css/l/l4_7u7bnd.css';
import '../../css/n/ng09lzckg.css';
import '../../css/m/mp47v-bgh.css';
import '../../css/f/fea81ab1c.css';
import '../../css/l/lwgvwh1-p.css';
import '../../css/q/q0w0nvbeq.css';
import '../../css/e/es5ilvwrz.css';
import '../../css/x/xrskn9wll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="i1qvydbvl wm-shadow"/><path class="l4_7u7bnd"/><path class="ng09lzckg"/><path class="mp47v-bgh"/><path class="fea81ab1c"/><path class="lwgvwh1-p"/><path class="q0w0nvbeq"/><path class="es5ilvwrz"/><path class="wm-deco xrskn9wll"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:person-cycling"} {...others} />);
}

export default Component;
