import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lqhk5ys5t.css';
import '../../css/m/mttkm_1jw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lqhk5ys5t"/><path class="mttkm_1jw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hook"} {...others} />);
}

export default Component;
