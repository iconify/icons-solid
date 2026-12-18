import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/u/uhux601xl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="uhux601xl"/><line x1="14" x2="14" y1="6" y2="15.25"/><line x1="12" x2="16" y1="8" y2="8"/><line x1="9.5" x2="14.5" y1="17.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-dong"} {...others} />);
}

export default Component;
