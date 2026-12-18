import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6-kgvb9i.css';
import '../../css/o/o0bg8ybqv.css';
import '../../css/i/ilkoscc2g.css';
import '../../css/r/rwj6vkb1d.css';
import '../../css/t/t7w6-wo0r.css';
import '../../css/c/ctmybxzkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6-kgvb9i"/><path class="o0bg8ybqv"/><path class="ilkoscc2g"/><path class="rwj6vkb1d"/><path class="t7w6-wo0r"/><path class="ctmybxzkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tram"} {...others} />);
}

export default Component;
