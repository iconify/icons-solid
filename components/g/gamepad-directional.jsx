import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f6vb6fbhx.css';
import '../../css/q/qk16mlbev.css';
import '../../css/a/a1g2mucdv.css';
import '../../css/p/p4i01cbqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f6vb6fbhx"/><path class="qk16mlbev"/><path class="a1g2mucdv"/><path class="p4i01cbqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gamepad-directional"} {...others} />);
}

export default Component;
