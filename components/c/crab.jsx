import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/njl-0fbqs.css';
import '../../css/u/ufrpfn6yd.css';
import '../../css/l/lrn1tqboh.css';
import '../../css/k/kzatybbqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="njl-0fbqs"/><circle class="ufrpfn6yd"/><circle class="lrn1tqboh"/><path class="kzatybbqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crab"} {...others} />);
}

export default Component;
