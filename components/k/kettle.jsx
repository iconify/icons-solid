import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qp9ff7ror.css';
import '../../css/u/uupojlb3d.css';
import '../../css/n/nukutjtel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qp9ff7ror"/><path class="uupojlb3d"/><path class="nukutjtel"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:kettle"} {...others} />);
}

export default Component;
