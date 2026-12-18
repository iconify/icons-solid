import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zv8znbbmz.css';
import '../../css/c/c3qa5ubae.css';
import '../../css/u/ugbxnlb7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zv8znbbmz"/><path class="c3qa5ubae"/><path class="ugbxnlb7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:two-factor"} {...others} />);
}

export default Component;
