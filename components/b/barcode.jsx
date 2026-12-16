import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/o928b-q6h.css';
import '../../css/q/qmycarc7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="o928b-q6h"/><path class="qmycarc7n wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:barcode"} {...others} />);
}

export default Component;
