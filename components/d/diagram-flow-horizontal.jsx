import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wctkq8bue.css';
import '../../css/v/v_0l44pss.css';
import '../../css/j/jjjb4jbqu.css';
import '../../css/j/j-6s3xb1w.css';
import '../../css/h/h66k29bsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wctkq8bue"/><path class="v_0l44pss"/><path class="jjjb4jbqu"/><path class="j-6s3xb1w"/><path class="h66k29bsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diagram-flow-horizontal"} {...others} />);
}

export default Component;
