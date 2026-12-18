import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/os89zhb7i.css';
import '../../css/g/g018p5b2z.css';
import '../../css/m/mdfw68jds.css';
import '../../css/t/tkth_ueja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="os89zhb7i"/><path class="g018p5b2z"/><path class="mdfw68jds"/><path class="tkth_ueja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:app-grid-2"} {...others} />);
}

export default Component;
