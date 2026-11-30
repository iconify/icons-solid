import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/x/x0w9k7z0v.css';
import '../../css/f/fo1xl8b6r.css';
import '../../css/g/g4y231drf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="x0w9k7z0v"/><path class="fo1xl8b6r"/><path class="g4y231drf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:baby"} {...others} />);
}

export default Component;
