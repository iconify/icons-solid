import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/azmd11b2o.css';
import '../../css/o/oh4mirbli.css';
import '../../css/o/o77615sih.css';
import '../../css/j/jm7hdcb2p.css';
import '../../css/h/haj028e2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="azmd11b2o"/><path class="oh4mirbli"/><path class="o77615sih"/><path class="jm7hdcb2p"/><path class="haj028e2e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:broadcast"} {...others} />);
}

export default Component;
