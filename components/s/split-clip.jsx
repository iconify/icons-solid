import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xnq1wsb6g.css';
import '../../css/g/gf6u3gxcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xnq1wsb6g"/><rect class="gf6u3gxcw"/><line x1="12" x2="12" y1="3" y2="5.5"/><line x1="12" x2="12" y1="9" y2="15"/><line x1="12" x2="12" y1="18.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:split-clip"} {...others} />);
}

export default Component;
