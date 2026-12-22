import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jptouv97c.css';
import '../../css/w/w67v7dbvk.css';
import '../../css/z/zsc696x8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jptouv97c"/><path class="w67v7dbvk"/><path class="zsc696x8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:receipt-cent"} {...others} />);
}

export default Component;
