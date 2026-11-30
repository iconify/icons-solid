import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nq4fcsbht.css';
import '../../css/m/md-tsaczh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nq4fcsbht"/><path class="md-tsaczh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:kettlebell"} {...others} />);
}

export default Component;
