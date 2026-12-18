import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/g/gp0egaclj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="gp0egaclj"/><line x1="14.34" x2="15.85" y1="6.21" y2="7.07"/><line x1="18.11" x2="17.52" y1="13.3" y2="14.93"/><line x1="11.78" x2="10.07" y1="18.25" y2="17.94"/><line x1="5.81" x2="5.81" y1="12.87" y2="11.13"/><line x1="9.18" x2="10.75" y1="6.7" y2="6.13"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bagel"} {...others} />);
}

export default Component;
