import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t5m04g1yw.css';
import '../../css/i/io-lkp2ru.css';
import '../../css/s/sp94nrhdh.css';
import '../../css/q/qigzvwbrb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t5m04g1yw"/><path class="io-lkp2ru"/><path class="sp94nrhdh"/><circle class="qigzvwbrb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:burst"} {...others} />);
}

export default Component;
