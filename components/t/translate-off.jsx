import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gwi1ib-7m.css';
import '../../css/g/gg8po-npf.css';
import '../../css/x/xh9oz2b9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gwi1ib-7m"/><line x1="4.5" x2="10.5" y1="17.5" y2="17.5"/><line x1="16.75" x2="16.75" y1="3" y2="5.5"/><line x1="13" x2="20.5" y1="5.5" y2="5.5"/><path class="gg8po-npf"/><path class="xh9oz2b9q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:translate-off"} {...others} />);
}

export default Component;
