import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zjn9e8hwv.css';
import '../../css/m/mj0v89l2u.css';
import '../../css/i/ijpr6ebdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zjn9e8hwv"/><path class="mj0v89l2u"/><path class="ijpr6ebdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:inbox-arrow-up"} {...others} />);
}

export default Component;
