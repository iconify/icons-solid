import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/v/vmln8oign.css';
import '../../css/h/hg7a6w9bn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="vmln8oign"/><path class="hg7a6w9bn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sheet"} {...others} />);
}

export default Component;
