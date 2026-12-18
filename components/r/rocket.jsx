import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wiltjc59h.css';
import '../../css/g/g4xzoroef.css';
import '../../css/p/pfvnppqhm.css';
import '../../css/i/iq37hliqn.css';
import '../../css/g/gys81z2fm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wiltjc59h"/><path class="g4xzoroef"/><path class="pfvnppqhm"/><path class="iq37hliqn"/><path class="gys81z2fm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rocket"} {...others} />);
}

export default Component;
