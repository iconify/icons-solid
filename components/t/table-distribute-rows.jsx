import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qj-2ax_bq.css';
import '../../css/z/zcru9pbop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qj-2ax_bq"/><line x1="9" x2="21" y1="9" y2="9"/><line x1="9" x2="21" y1="15" y2="15"/><line x1="5" x2="5" y1="3.5" y2="20.5"/><path class="zcru9pbop"/><line x1="3.5" x2="6.5" y1="9" y2="9"/><line x1="3.5" x2="6.5" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-distribute-rows"} {...others} />);
}

export default Component;
