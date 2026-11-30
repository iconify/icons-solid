import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ruxurvgqj.css';
import '../../css/m/myz4llnzx.css';
import '../../css/l/l-cq5q3lh.css';
import '../../css/u/uzkoaipat.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ruxurvgqj"/><path class="myz4llnzx"/><path class="l-cq5q3lh"/><path class="uzkoaipat"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mailbox"} {...others} />);
}

export default Component;
