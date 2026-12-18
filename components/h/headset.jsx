import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3cij7m2u.css';
import '../../css/a/acgd7tj4s.css';
import '../../css/m/mnhy26b1p.css';
import '../../css/m/mvran-etg.css';
import '../../css/x/x96j3_jly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r3cij7m2u"/><rect class="acgd7tj4s"/><rect class="mnhy26b1p"/><path class="mvran-etg"/><rect class="x96j3_jly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:headset"} {...others} />);
}

export default Component;
