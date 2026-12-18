import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/y/yltbixb_u.css';
import '../../css/r/r1os9209e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="yltbixb_u"/><path class="r1os9209e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:panels-right-bottom"} {...others} />);
}

export default Component;
