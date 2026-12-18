import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dojni1e9r.css';
import '../../css/x/xdon__krj.css';
import '../../css/i/i5ah86btu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dojni1e9r"/><line x1="2.5" x2="21.5" y1="14.5" y2="14.5"/><line x1="8.75" x2="8.75" y1="14.5" y2="20.5"/><line x1="15.25" x2="15.25" y1="14.5" y2="20.5"/><line x1="9" x2="15" y1="11.5" y2="6.5"/><circle class="xdon__krj"/><circle class="i5ah86btu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bond"} {...others} />);
}

export default Component;
