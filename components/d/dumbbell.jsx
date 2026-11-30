import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k_20l72ni.css';
import '../../css/m/m1vnejs9i.css';
import '../../css/u/ud_co9bas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k_20l72ni"/><path class="m1vnejs9i"/><path class="ud_co9bas"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dumbbell"} {...others} />);
}

export default Component;
