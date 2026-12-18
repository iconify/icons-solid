import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp0egaclj.css';
import '../../css/v/v90gbqbox.css';
import '../../css/u/uyug67bjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="gp0egaclj"/><circle class="v90gbqbox"/><path class="uyug67bjq"/><line x1="17.8" x2="20.69" y1="13.55" y2="14.33"/><line x1="12" x2="12" y1="9" y2="6"/><line x1="14.6" x2="17.2" y1="13.5" y2="15"/><line x1="9.4" x2="6.8" y1="13.5" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-sunburst"} {...others} />);
}

export default Component;
