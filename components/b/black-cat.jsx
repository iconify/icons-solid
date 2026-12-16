import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iqy-9_e9x.css';
import '../../css/w/wbk0-vbry.css';
import '../../css/h/hmm096bwg.css';
import '../../css/n/ndvbo2bpn.css';
import '../../css/x/x_qpfvurz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iqy-9_e9x wm-a"/><path class="wbk0-vbry wm-k"/><path class="hmm096bwg wm-k"/><path class="ndvbo2bpn wm-k"/><path class="wm-k x_qpfvurz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:black-cat"} {...others} />);
}

export default Component;
