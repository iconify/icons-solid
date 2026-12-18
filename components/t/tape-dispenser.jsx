import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkg-91izz.css';
import '../../css/a/ar4xtlbll.css';
import '../../css/k/knh1ebcoz.css';
import '../../css/p/pvhis3buq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="jkg-91izz"/><circle class="ar4xtlbll"/><path class="knh1ebcoz"/><rect class="pvhis3buq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tape-dispenser"} {...others} />);
}

export default Component;
