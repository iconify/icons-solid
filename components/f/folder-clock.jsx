import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k1f7y1mkl.css';
import '../../css/j/jzwbs7b3c.css';
import '../../css/v/vswzoebaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="k1f7y1mkl"/><path class="jzwbs7b3c"/><path class="vswzoebaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-clock"} {...others} />);
}

export default Component;
