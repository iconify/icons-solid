import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ungkwibod.css';
import '../../css/g/g18m7um0o.css';
import '../../css/g/gte_chbla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ungkwibod"/><circle class="g18m7um0o"/><path class="gte_chbla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:packing-tape"} {...others} />);
}

export default Component;
