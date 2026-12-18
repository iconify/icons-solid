import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kmymdibie.css';
import '../../css/x/xfqskubyo.css';
import '../../css/a/agkmg5rxf.css';
import '../../css/i/ie0yr-bkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kmymdibie"/><path class="xfqskubyo"/><circle class="agkmg5rxf"/><circle class="ie0yr-bkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shot-put"} {...others} />);
}

export default Component;
