import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z0d3e9f2r.css';
import '../../css/e/eqc0-7fpi.css';
import '../../css/g/gq-2m3bqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z0d3e9f2r"/><path class="eqc0-7fpi"/><path class="gq-2m3bqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:upload"} {...others} />);
}

export default Component;
