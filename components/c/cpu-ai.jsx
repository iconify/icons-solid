import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vezda-xuj.css';
import '../../css/z/z9az_vl7t.css';
import '../../css/f/f_fr793uq.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vezda-xuj"/><path class="z9az_vl7t"/><path class="f_fr793uq"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cpu-ai"} {...others} />);
}

export default Component;
