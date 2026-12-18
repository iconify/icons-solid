import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tkiz8unos.css';
import '../../css/r/rbbi2lmvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tkiz8unos"/><path class="rbbi2lmvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:magnet"} {...others} />);
}

export default Component;
