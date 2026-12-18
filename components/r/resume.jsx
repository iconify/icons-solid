import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7d5wvbtb.css';
import '../../css/g/gqofybcqz.css';
import '../../css/j/jpkcszb1g.css';
import '../../css/s/shl40ob6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o7d5wvbtb"/><path class="gqofybcqz"/><circle class="jpkcszb1g"/><path class="shl40ob6g"/><line x1="14.75" x2="17" y1="12.75" y2="12.75"/><line x1="7" x2="17" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:resume"} {...others} />);
}

export default Component;
