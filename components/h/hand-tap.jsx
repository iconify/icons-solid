import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mqeky7fjb.css';
import '../../css/u/ufi53eb3t.css';
import '../../css/p/phvpaebqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mqeky7fjb"/><path class="ufi53eb3t"/><path class="phvpaebqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hand-tap"} {...others} />);
}

export default Component;
