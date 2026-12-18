import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xd2cijbkd.css';
import '../../css/k/kvzjyl99b.css';
import '../../css/y/ykju4cb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xd2cijbkd"/><path class="kvzjyl99b"/><path class="ykju4cb0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ointment"} {...others} />);
}

export default Component;
