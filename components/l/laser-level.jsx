import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t117lrb0w.css';
import '../../css/c/cfxjg5bht.css';
import '../../css/k/kph2xdbqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t117lrb0w"/><circle class="cfxjg5bht"/><path class="kph2xdbqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:laser-level"} {...others} />);
}

export default Component;
