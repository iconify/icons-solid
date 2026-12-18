import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylmtgm27f.css';
import '../../css/r/r4n3y-bnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ylmtgm27f"/><line x1="6" x2="4.75" y1="12.5" y2="6"/><line x1="18" x2="19.25" y1="12.5" y2="6"/><circle class="r4n3y-bnx"/><line x1="10.5" x2="17.5" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:router"} {...others} />);
}

export default Component;
