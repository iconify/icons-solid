import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tpvy-cw-i.css';
import '../../css/x/xenr55hzn.css';
import '../../css/s/s_wp055nf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tpvy-cw-i"/><circle class="xenr55hzn"/><circle class="s_wp055nf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:car-zap"} {...others} />);
}

export default Component;
