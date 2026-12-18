import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/utcu5jylg.css';
import '../../css/o/ow23ko91x.css';
import '../../css/l/lvgkwfbvy.css';
import '../../css/a/a_zfi0byx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="utcu5jylg"/><path class="ow23ko91x"/><path class="lvgkwfbvy"/><path class="a_zfi0byx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:footprints"} {...others} />);
}

export default Component;
