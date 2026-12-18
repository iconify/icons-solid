import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t3v316bct.css';
import '../../css/k/k2dk-ccgu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t3v316bct"/><line x1="8.5" x2="8.5" y1="10.5" y2="14"/><line x1="8.5" x2="13" y1="10.5" y2="10.5"/><path class="k2dk-ccgu"/><line x1="17.25" x2="17.25" y1="7.5" y2="4.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cargo-ship"} {...others} />);
}

export default Component;
