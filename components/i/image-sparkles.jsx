import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xdb0pl6uy.css';
import '../../css/a/a7ian1blj.css';
import '../../css/c/cjeufchxw.css';
import '../../css/q/q3xh5nbyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xdb0pl6uy"/><path class="a7ian1blj"/><path class="cjeufchxw"/><path class="q3xh5nbyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-sparkles"} {...others} />);
}

export default Component;
