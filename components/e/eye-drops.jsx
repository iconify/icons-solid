import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwz7ur_xz.css';
import '../../css/k/kexaihbvp.css';
import '../../css/h/hm1xp2bzy.css';
import '../../css/g/gexeqdtki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xwz7ur_xz"/><circle class="kexaihbvp"/><path class="hm1xp2bzy"/><circle class="gexeqdtki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eye-drops"} {...others} />);
}

export default Component;
