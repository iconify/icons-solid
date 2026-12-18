import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jd8h02ksj.css';
import '../../css/l/lz1q2dbve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jd8h02ksj"/><path class="lz1q2dbve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ungroup"} {...others} />);
}

export default Component;
