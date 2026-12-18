import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1y7wos1y.css';
import '../../css/n/n5_0_ccyf.css';
import '../../css/m/myxzx4boi.css';
import '../../css/f/f-4vnovla.css';
import '../../css/r/rgdnub8sx.css';
import '../../css/u/u2-70q85w.css';
import '../../css/l/l00ht_axs.css';
import '../../css/p/p47_ej4ii.css';
import '../../css/a/aavbe6brs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c1y7wos1y"/><rect class="n5_0_ccyf"/><circle class="myxzx4boi"/><circle class="f-4vnovla"/><circle class="rgdnub8sx"/><circle class="u2-70q85w"/><circle class="l00ht_axs"/><circle class="p47_ej4ii"/><circle class="aavbe6brs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:padel-racket"} {...others} />);
}

export default Component;
