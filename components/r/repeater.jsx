import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9w8r7b2h.css';
import '../../css/k/kexaihbvp.css';
import '../../css/p/pkubwxh_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o9w8r7b2h"/><line x1="12" x2="12" y1="14.5" y2="8.5"/><circle class="kexaihbvp"/><path class="pkubwxh_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:repeater"} {...others} />);
}

export default Component;
