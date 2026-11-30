import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ilrvv0bky.css';
import '../../css/s/sp5wxqxzt.css';
import '../../css/a/abev29h5u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ilrvv0bky"/><path class="sp5wxqxzt"/><path class="abev29h5u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pencil-sparkles"} {...others} />);
}

export default Component;
