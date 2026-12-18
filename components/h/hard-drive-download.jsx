import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9up3lbct.css';
import '../../css/o/orz7wpxlh.css';
import '../../css/i/iq7c02bsp.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c9up3lbct"/><path class="orz7wpxlh"/><circle class="iq7c02bsp"/><path class="w169wwp-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hard-drive-download"} {...others} />);
}

export default Component;
