import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zufhtjckp.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/b/b6wryubcf.css';
import '../../css/c/cxx_ucbtu.css';
import '../../css/k/krjpwcbik.css';
import '../../css/f/f1zung1nr.css';
import '../../css/i/irgw4ubmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zufhtjckp"/><circle class="k5cuun4bu"/><path class="b6wryubcf"/><circle class="cxx_ucbtu"/><circle class="krjpwcbik"/><circle class="f1zung1nr"/><circle class="irgw4ubmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hub"} {...others} />);
}

export default Component;
