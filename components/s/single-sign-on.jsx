import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks6jkbbsx.css';
import '../../css/p/p32le3but.css';
import '../../css/u/u2-43jb2h.css';
import '../../css/j/jy_hihb_a.css';
import '../../css/h/h7dwlimqc.css';
import '../../css/f/fvxd9vbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ks6jkbbsx"/><circle class="p32le3but"/><line x1="9.75" x2="17.5" y1="12" y2="12"/><path class="u2-43jb2h"/><circle class="jy_hihb_a"/><circle class="h7dwlimqc"/><circle class="fvxd9vbqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:single-sign-on"} {...others} />);
}

export default Component;
