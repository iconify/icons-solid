import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y7_zcac-l.css';
import '../../css/v/v8p4tpb3x.css';
import '../../css/d/d1e0zi2-e.css';
import '../../css/h/hk7iusfqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y7_zcac-l"/><path class="v8p4tpb3x"/><path class="d1e0zi2-e"/><path class="hk7iusfqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:credit-card-x"} {...others} />);
}

export default Component;
