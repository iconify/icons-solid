import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s5gcqbvfp.css';
import '../../css/k/kod_f7g-r.css';
import '../../css/q/qhzthpipn.css';
import '../../css/l/lw7hz0mpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s5gcqbvfp"/><path class="kod_f7g-r"/><path class="qhzthpipn"/><path class="lw7hz0mpw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:satellite-dish"} {...others} />);
}

export default Component;
