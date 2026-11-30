import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/s/s77txxgmt.css';
import '../../css/s/suiofww3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="dvt7o1bcw"/><path class="s77txxgmt"/><path class="suiofww3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:kanban"} {...others} />);
}

export default Component;
