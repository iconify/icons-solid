import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/l-aatkb9o.css';
import '../../css/d/de_5twb5z.css';
import '../../css/w/w12hrlbtf.css';
import '../../css/y/yg88fnbjh.css';
import '../../css/t/t8hw94r-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="l-aatkb9o"/><path class="de_5twb5z"/><path class="w12hrlbtf"/><path class="yg88fnbjh"/><path class="t8hw94r-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:arrow-up-wide-narrow"} {...others} />);
}

export default Component;
