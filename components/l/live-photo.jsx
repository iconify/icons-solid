import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vi1-mo6xt.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/z/zky8wmb8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vi1-mo6xt"/><path class="q6j6feh9p"/><path class="zky8wmb8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:live-photo"} {...others} />);
}

export default Component;
