import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nengmbb3r.css';
import '../../css/p/p_zol0b5y.css';
import '../../css/k/kxk-ttbuc.css';
import '../../css/f/fsftuqbsi.css';
import '../../css/f/f7r42znre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nengmbb3r"/><circle class="p_zol0b5y"/><circle class="kxk-ttbuc"/><path class="fsftuqbsi"/><rect class="f7r42znre"/><line x1="7" x2="7" y1="2.75" y2="21.25"/><line x1="17" x2="17" y1="2.75" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:zoo"} {...others} />);
}

export default Component;
