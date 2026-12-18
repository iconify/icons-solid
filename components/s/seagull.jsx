import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifkhe6b0t.css';
import '../../css/i/ib7ghzbxd.css';
import '../../css/e/eud3q1a8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ifkhe6b0t"/><path class="ib7ghzbxd"/><line x1="4.9" x2="2.75" y1="10.6" y2="11.25"/><circle class="eud3q1a8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seagull"} {...others} />);
}

export default Component;
