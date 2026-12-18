import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_n-rxbsw.css';
import '../../css/u/uggkmvb5m.css';
import '../../css/k/ke8sj2bfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a_n-rxbsw"/><circle class="uggkmvb5m"/><line x1="12" x2="12" y1="12" y2="18.5"/><path class="ke8sj2bfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:price-down"} {...others} />);
}

export default Component;
