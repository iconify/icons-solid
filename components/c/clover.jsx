import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n8uh67muq.css';
import '../../css/w/wo71ybcwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n8uh67muq"/><path class="wo71ybcwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:clover"} {...others} />);
}

export default Component;
