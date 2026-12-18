import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adqxhqbvn.css';
import '../../css/o/oue1k6bjx.css';
import '../../css/m/mu61up4vf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="adqxhqbvn"/><path class="oue1k6bjx"/><circle class="mu61up4vf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:images"} {...others} />);
}

export default Component;
