import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaqn05azn.css';
import '../../css/t/t-c-uxhyo.css';
import '../../css/l/lf940mbnz.css';
import '../../css/g/grrca-k8c.css';
import '../../css/s/so8hnqbqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kaqn05azn"/><circle class="t-c-uxhyo"/><circle class="lf940mbnz"/><circle class="grrca-k8c"/><path class="so8hnqbqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pea-pod"} {...others} />);
}

export default Component;
