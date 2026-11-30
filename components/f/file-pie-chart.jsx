import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/b/b4laqw7tc.css';
import '../../css/g/g3-7d9hdw.css';
import '../../css/i/ihcl6hcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="b4laqw7tc"/><path class="g3-7d9hdw"/><path class="ihcl6hcog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-pie-chart"} {...others} />);
}

export default Component;
