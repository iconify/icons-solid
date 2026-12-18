import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e1-19dwfx.css';
import '../../css/z/zpxokybjy.css';
import '../../css/b/brviun6zy.css';
import '../../css/u/uhoa42i6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e1-19dwfx"/><path class="zpxokybjy"/><path class="brviun6zy"/><path class="uhoa42i6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:door-open"} {...others} />);
}

export default Component;
