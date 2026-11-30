import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oy-p5xbgj.css';
import '../../css/a/ak4wbei9h.css';
import '../../css/w/w-n9cmikt.css';
import '../../css/q/qkb1s_6zx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oy-p5xbgj"/><path class="ak4wbei9h"/><path class="w-n9cmikt"/><path class="qkb1s_6zx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:antenna"} {...others} />);
}

export default Component;
