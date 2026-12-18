import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skfo9zbsv.css';
import '../../css/y/yog9-rb1t.css';
import '../../css/i/io-pt5bwq.css';
import '../../css/a/an3jsg3dw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="skfo9zbsv"/><path class="yog9-rb1t"/><path class="io-pt5bwq"/><path class="an3jsg3dw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bottle"} {...others} />);
}

export default Component;
